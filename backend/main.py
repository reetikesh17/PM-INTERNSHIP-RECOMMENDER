import os
import re
import time
import pandas as pd
from typing import List, Optional, Dict, Any
from fastapi import FastAPI, HTTPException, Depends, Body, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, validator
from passlib.context import CryptContext
import jwt
from datetime import datetime, timedelta, timezone
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

# --------------------------
# Config
# --------------------------
CSV_PATH = os.environ.get("INTERNSHIP_CSV_PATH", "../internship_dataset_with_formatted_deadline.csv")
JWT_SECRET = os.environ.get("JWT_SECRET", "dev_super_secret_change_me")
JWT_ALG = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 12  # 12 hours
GOOGLE_CLIENT_ID = os.environ.get("GOOGLE_CLIENT_ID", "")  # set in prod

# --------------------------
# App & CORS
# --------------------------
app = FastAPI(title="Internship Matcher API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for local demo; tighten in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --------------------------
# Simple in-memory user store (demo)
# In production: use a real DB.
# --------------------------
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
_users_by_id: Dict[str, Dict[str, Any]] = {}  # {user_id: {password_hash, created_at}}
_google_users: Dict[str, Dict[str, Any]] = {}  # {google_sub: {...}}

def hash_password(plain: str) -> str:
    return pwd_context.hash(plain)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)

def create_access_token(sub: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode = {"sub": sub, "exp": expire}
    return jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALG)

def decode_token(token: str) -> str:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALG])
        return payload["sub"]
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

# --------------------------
# Load CSV and normalize
# --------------------------
def _split_keywords(val: Any) -> List[str]:
    if pd.isna(val):
        return []
    # split by comma, semicolon, or pipe
    parts = re.split(r"[;,|]", str(val))
    return [p.strip() for p in parts if p and p.strip().lower() != "na"]

df = pd.read_csv(CSV_PATH)

expected_cols = [
    "Company_ID", "Company_Name", "Sector", "Skill", "Location",
    "Mode_of_Internship", "Internship_Type", "Soft_Skill", "Hard_Skill",
    "Stipend", "Deadline"
]
missing = [c for c in expected_cols if c not in df.columns]
if missing:
    raise RuntimeError(f"CSV missing columns: {missing}")

# Normalize helper columns
df["_Skills_List"] = df["Skill"].apply(_split_keywords)
df["_Soft_Skills_List"] = df["Soft_Skill"].apply(_split_keywords)
df["_Hard_Skills_List"] = df["Hard_Skill"].apply(_split_keywords)

# Parse deadline to ISO (if possible)
def _fmt_deadline(x):
    try:
        return pd.to_datetime(x).date().isoformat()
    except Exception:
        return str(x)

df["_Deadline_ISO"] = df["Deadline"].apply(_fmt_deadline)

# --------------------------
# Fixed options (as requested)
# --------------------------
FIXED_OPTIONS = {
    "sectors": ["HR", "IT", "Management", "Finance", "Consulting", "Sales", "Medicine"],
    "skills_by_sector": {
        "HR": ["Recruiting", "Onboarding", "Communication", "HRIS"],
        "IT": ["Python", "Java", "SQL", "Web Development", "Cloud"],
        "Management": ["Leadership", "Project Management", "Planning", "Analytics"],
        "Finance": ["Excel", "Accounting", "Financial Modeling", "Risk"],
        "Consulting": ["Problem Solving", "PowerPoint", "Client Handling", "Analytics"],
        "Sales": ["Lead Generation", "Negotiation", "CRM", "Pitching"],
        "Medicine": ["Patient Care", "Documentation", "Research", "Hygiene"]
    },
    "locations": ["Delhi", "NCR", "Gurugram", "Bangalore", "Hyderabad", "Mumbai", "Pune", "Chennai"],
    "modes": ["Online", "Offline", "Hybrid"],
    "types": ["Full time", "Part time"]
}

# --------------------------
# Schemas
# --------------------------
class RegisterBody(BaseModel):
    user_id: str = Field(..., min_length=3, max_length=64)
    password: str = Field(..., min_length=6, max_length=128)

class LoginBody(BaseModel):
    user_id: str
    password: str

class GoogleLoginBody(BaseModel):
    id_token: str

class Weights(BaseModel):
    sector: int
    skills: int
    location: int
    mode: int
    internship_type: int

    @validator("*")
    def non_negative(cls, v):
        if v < 0:
            raise ValueError("weights must be >= 0")
        return v

    @property
    def total(self) -> int:
        return self.sector + self.skills + self.location + self.mode + self.internship_type

class SearchBody(BaseModel):
    sector: str
    skills: List[str] = []
    location: str
    mode: str
    internship_type: str
    weights: Weights

class InternshipCard(BaseModel):
    company_id: str
    company_name: str
    sector: str
    location: str
    mode: str
    internship_type: str
    stipend: Optional[str]
    deadline: Optional[str]
    score: float

# --------------------------
# Auth endpoints
# --------------------------
@app.post("/auth/register")
def register(body: RegisterBody):
    if body.user_id in _users_by_id:
        raise HTTPException(400, "User already exists")
    _users_by_id[body.user_id] = {
        "password_hash": hash_password(body.password),
        "created_at": int(time.time()),
    }
    token = create_access_token(sub=body.user_id)
    return {"access_token": token, "token_type": "bearer"}

@app.post("/auth/login")
def login(body: LoginBody):
    u = _users_by_id.get(body.user_id)
    if not u or not verify_password(body.password, u["password_hash"]):
        raise HTTPException(401, "Invalid credentials")
    token = create_access_token(sub=body.user_id)
    return {"access_token": token, "token_type": "bearer"}

@app.post("/auth/google")
def google_login(body: GoogleLoginBody):
    if not body.id_token:
        raise HTTPException(400, "Missing id_token")
    try:
        idinfo = id_token.verify_oauth2_token(
            body.id_token, google_requests.Request(), GOOGLE_CLIENT_ID if GOOGLE_CLIENT_ID else None
        )
        # idinfo contains 'sub' (user unique ID), 'email', etc.
        sub = idinfo["sub"]
        _google_users.setdefault(sub, {"created_at": int(time.time()), "email": idinfo.get("email")})
        token = create_access_token(sub=f"google:{sub}")
        return {"access_token": token, "token_type": "bearer"}
    except Exception as e:
        raise HTTPException(401, f"Google token verification failed: {e}")

# --------------------------
# Auth dependency
# --------------------------
def get_current_user(authorization: Optional[str] = Header(default=None)) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "Missing or invalid Authorization header")
    token = authorization.split(" ", 1)[1]
    return decode_token(token)

# --------------------------
# Options endpoint
# --------------------------
@app.get("/options")
def get_options():
    return FIXED_OPTIONS

# --------------------------
# Scoring
# --------------------------
def jaccard(a: List[str], b: List[str]) -> float:
    sa = set([x.lower() for x in a])
    sb = set([x.lower() for x in b])
    if not sa and not sb:
        return 0.0
    inter = len(sa & sb)
    union = len(sa | sb)
    return inter / union if union else 0.0

def score_row(row, body: SearchBody) -> float:
    """Return a 0..100 score based on weights."""
    w = body.weights

    # Sector (exact match)
    sector_score = 1.0 if str(row["Sector"]).strip().lower() == body.sector.strip().lower() else 0.0

    # Skills (Jaccard overlap on 'Skill')
    skills_list = row["_Skills_List"]
    skills_score = jaccard(skills_list, body.skills)

    # Location (exact)
    location_score = 1.0 if str(row["Location"]).strip().lower() == body.location.strip().lower() else 0.0

    # Mode (exact)
    mode_score = 1.0 if str(row["Mode_of_Internship"]).strip().lower() == body.mode.strip().lower() else 0.0

    # Internship type (exact)
    type_score = 1.0 if str(row["Internship_Type"]).strip().lower() == body.internship_type.strip().lower() else 0.0

    total = (
        sector_score * w.sector +
        skills_score * w.skills +
        location_score * w.location +
        mode_score * w.mode +
        type_score * w.internship_type
    )
    return float(total)

# --------------------------
# Search endpoint
# --------------------------
@app.post("/internships/search", response_model=List[InternshipCard])
def search_internships(body: SearchBody, user: str = Depends(get_current_user)):
    if body.weights.total != 100:
        raise HTTPException(400, "Sum of all weights must be exactly 100")

    rows = []
    for _, row in df.iterrows():
        s = score_row(row, body)
        if s > 0:
            rows.append({
                "company_id": str(row["Company_ID"]),
                "company_name": row["Company_Name"],
                "sector": row["Sector"],
                "location": row["Location"],
                "mode": row["Mode_of_Internship"],
                "internship_type": row["Internship_Type"],
                "stipend": None if pd.isna(row["Stipend"]) else str(row["Stipend"]),
                "deadline": row["_Deadline_ISO"],
                "score": round(s, 2),
            })
    rows.sort(key=lambda x: (-x["score"], x["company_name"]))
    return rows[:100]  # top 100

# --------------------------
# Read more (detail)
# --------------------------
@app.get("/internships/{company_id}")
def get_internship(company_id: str, user: str = Depends(get_current_user)):
    match = df[df["Company_ID"].astype(str) == company_id]
    if match.empty:
        raise HTTPException(404, "Not found")
    row = match.iloc[0]
    return {
        "company_id": str(row["Company_ID"]),
        "company_name": row["Company_Name"],
        "sector": row["Sector"],
        "skills": row["_Skills_List"],
        "soft_skills": row["_Soft_Skills_List"],
        "hard_skills": row["_Hard_Skills_List"],
        "location": row["Location"],
        "mode": row["Mode_of_Internship"],
        "internship_type": row["Internship_Type"],
        "stipend": None if pd.isna(row["Stipend"]) else str(row["Stipend"]),
        "deadline": row["_Deadline_ISO"],
    }

# --------------------------
# Apply endpoint (simulated)
# --------------------------
@app.post("/internships/{company_id}/apply")
def apply(company_id: str, user: str = Depends(get_current_user)):
    match = df[df["Company_ID"].astype(str) == company_id]
    if match.empty:
        raise HTTPException(404, "Not found")
    # In real life, store application in DB and/or trigger email.
    return {"status": "applied", "company_id": company_id}