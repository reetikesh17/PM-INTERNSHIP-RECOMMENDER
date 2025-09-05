"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapPin, Clock, DollarSign, Calendar, Building2, LogOut, Bookmark, BookmarkCheck } from "lucide-react"

const internshipDataset = [
  {
    id: 1,
    title: "Software Development Intern",
    company: "TechCorp Solutions",
    sector: "IT",
    skills: ["Programming", "Database Management"],
    location: "Bangalore",
    mode: "Hybrid",
    type: "Full time",
    stipend: "₹25,000/month",
    deadline: "2024-02-15",
    description: "Work on cutting-edge web applications using modern technologies.",
    requirements: ["React", "Node.js", "MongoDB"],
    duration: "6 months",
  },
  {
    id: 2,
    title: "HR Recruitment Intern",
    company: "PeopleFirst Inc",
    sector: "HR",
    skills: ["Recruitment", "Employee Relations"],
    location: "Mumbai",
    mode: "Offline",
    type: "Full time",
    stipend: "₹20,000/month",
    deadline: "2024-02-20",
    description: "Assist in talent acquisition and employee engagement activities.",
    requirements: ["Communication", "MS Office", "LinkedIn"],
    duration: "4 months",
  },
  {
    id: 3,
    title: "Financial Analyst Intern",
    company: "FinanceHub Ltd",
    sector: "Finance",
    skills: ["Financial Analysis", "Risk Management"],
    location: "Delhi",
    mode: "Online",
    type: "Part time",
    stipend: "₹18,000/month",
    deadline: "2024-02-25",
    description: "Analyze financial data and prepare investment reports.",
    requirements: ["Excel", "Financial Modeling", "Bloomberg"],
    duration: "3 months",
  },
  {
    id: 4,
    title: "Management Trainee",
    company: "BusinessPro Corp",
    sector: "Management",
    skills: ["Project Management", "Strategic Planning"],
    location: "Gurugram",
    mode: "Hybrid",
    type: "Full time",
    stipend: "₹30,000/month",
    deadline: "2024-03-01",
    description: "Lead cross-functional projects and strategic initiatives.",
    requirements: ["Leadership", "Analytics", "Presentation"],
    duration: "6 months",
  },
  {
    id: 5,
    title: "Business Consultant Intern",
    company: "ConsultMax",
    sector: "Consulting",
    skills: ["Business Analysis", "Client Management"],
    location: "Hyderabad",
    mode: "Offline",
    type: "Full time",
    stipend: "₹28,000/month",
    deadline: "2024-02-28",
    description: "Support client engagements and business process optimization.",
    requirements: ["Problem Solving", "PowerPoint", "Research"],
    duration: "5 months",
  },
  {
    id: 6,
    title: "Sales Development Intern",
    company: "SalesForce Pro",
    sector: "Sales",
    skills: ["Lead Generation", "Customer Relations"],
    location: "Pune",
    mode: "Hybrid",
    type: "Part time",
    stipend: "₹15,000/month",
    deadline: "2024-03-05",
    description: "Generate leads and build customer relationships.",
    requirements: ["CRM", "Communication", "Negotiation"],
    duration: "4 months",
  },
  {
    id: 7,
    title: "Medical Research Intern",
    company: "HealthCare Innovations",
    sector: "Medicine",
    skills: ["Medical Research", "Patient Care"],
    location: "Chennai",
    mode: "Offline",
    type: "Full time",
    stipend: "₹22,000/month",
    deadline: "2024-03-10",
    description: "Conduct clinical research and patient data analysis.",
    requirements: ["Research Methods", "Medical Knowledge", "Data Analysis"],
    duration: "6 months",
  },
  {
    id: 8,
    title: "IT Support Specialist",
    company: "TechSupport Hub",
    sector: "IT",
    skills: ["System Administration", "Cybersecurity"],
    location: "NCR",
    mode: "Online",
    type: "Part time",
    stipend: "₹16,000/month",
    deadline: "2024-02-18",
    description: "Provide technical support and maintain IT infrastructure.",
    requirements: ["Networking", "Troubleshooting", "Security"],
    duration: "3 months",
  },
  {
    id: 9,
    title: "Marketing Strategy Intern",
    company: "BrandBuilders",
    sector: "Management",
    skills: ["Operations", "Team Leadership"],
    location: "Mumbai",
    mode: "Hybrid",
    type: "Full time",
    stipend: "₹24,000/month",
    deadline: "2024-02-22",
    description: "Develop marketing strategies and campaign management.",
    requirements: ["Digital Marketing", "Analytics", "Creative Thinking"],
    duration: "5 months",
  },
  {
    id: 10,
    title: "Investment Banking Intern",
    company: "Capital Markets Ltd",
    sector: "Finance",
    skills: ["Investment Banking", "Accounting"],
    location: "Delhi",
    mode: "Offline",
    type: "Full time",
    stipend: "₹35,000/month",
    deadline: "2024-03-15",
    description: "Support M&A transactions and financial modeling.",
    requirements: ["Financial Modeling", "Valuation", "Excel"],
    duration: "6 months",
  },
]

const calculateMatchScore = (internship: any, userPreferences: any) => {
  let score = 0
  const weights = {
    sector: 30, // 30% weight for sector match
    skills: 25, // 25% weight for skills match
    location: 20, // 20% weight for location match
    mode: 15, // 15% weight for mode match
    type: 10, // 10% weight for type match
  }

  // Sector matching (30 points)
  if (userPreferences.sectors.includes(internship.sector)) {
    score += weights.sector
  }

  // Skills matching (25 points)
  const matchingSkills = internship.skills.filter((skill: string) => userPreferences.skills.includes(skill))
  if (matchingSkills.length > 0) {
    score += weights.skills * (matchingSkills.length / internship.skills.length)
  }

  // Location matching (20 points)
  if (internship.location === userPreferences.location) {
    score += weights.location
  }

  // Mode matching (15 points)
  if (internship.mode === userPreferences.mode) {
    score += weights.mode
  }

  // Type matching (10 points)
  if (internship.type === userPreferences.type) {
    score += weights.type
  }

  return Math.round(score)
}

export default function ResultsPage() {
  const router = useRouter()
  const [userPreferences, setUserPreferences] = useState<any>(null)
  const [matchedInternships, setMatchedInternships] = useState<any[]>([])
  const [savedInternships, setSavedInternships] = useState<number[]>([])
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [selectedInternship, setSelectedInternship] = useState<any>(null)

  useEffect(() => {
    // Get user preferences from localStorage
    const preferences = localStorage.getItem("userPreferences")
    if (preferences) {
      const parsedPreferences = JSON.parse(preferences)
      setUserPreferences(parsedPreferences)

      // Calculate match scores and sort by best matches
      const scoredInternships = internshipDataset.map((internship) => ({
        ...internship,
        matchScore: calculateMatchScore(internship, parsedPreferences),
      }))

      // Sort by match score and take top 5
      const topMatches = scoredInternships.sort((a, b) => b.matchScore - a.matchScore).slice(0, 5)

      setMatchedInternships(topMatches)
    } else {
      router.push("/setup-profile")
    }
  }, [router])

  const handleSaveInternship = (internshipId: number) => {
    setSavedInternships((prev) =>
      prev.includes(internshipId) ? prev.filter((id) => id !== internshipId) : [...prev, internshipId],
    )
  }

  const handleApplyNow = (internship: any) => {
    setSelectedInternship(internship)
    setShowApplyModal(true)
  }

  const handleLogout = () => {
    localStorage.removeItem("userPreferences")
    localStorage.removeItem("hasVisited")
    router.push("/")
  }

  if (!userPreferences) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading your recommendations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header */}
      <div className="bg-card/50 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold font-poppins">Your Personalized Recommendations</h1>
            <p className="text-muted-foreground">Based on your preferences and AI matching</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="bg-transparent">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-8">
        {/* User Preferences Summary */}
        <Card className="mb-8 shadow-lg border-0 bg-gradient-to-br from-card to-muted/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-2 w-2 bg-primary rounded-full"></div>
              Your Preferences
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Sectors</p>
                <div className="flex flex-wrap gap-1">
                  {userPreferences.sectors.map((sector: string) => (
                    <Badge key={sector} variant="secondary" className="text-xs">
                      {sector}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Skills</p>
                <div className="flex flex-wrap gap-1">
                  {userPreferences.skills.slice(0, 2).map((skill: string) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {userPreferences.skills.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{userPreferences.skills.length - 2}
                    </Badge>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Location</p>
                <Badge variant="outline" className="text-xs">
                  {userPreferences.location}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Mode</p>
                <Badge variant="outline" className="text-xs">
                  {userPreferences.mode}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Type</p>
                <Badge variant="outline" className="text-xs">
                  {userPreferences.type}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Internship Recommendations */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold font-poppins">Top 5 Matches for You</h2>
            <p className="text-muted-foreground">Sorted by match score</p>
          </div>

          <div className="grid gap-6">
            {matchedInternships.map((internship, index) => (
              <Card
                key={internship.id}
                className="shadow-lg border-0 bg-gradient-to-br from-card to-muted/30 card-hover"
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-12 w-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                          <Building2 className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold font-poppins">{internship.title}</h3>
                          <p className="text-muted-foreground">{internship.company}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{internship.matchScore}%</div>
                        <div className="text-xs text-muted-foreground">Match Score</div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSaveInternship(internship.id)}
                        className="text-muted-foreground hover:text-primary"
                      >
                        {savedInternships.includes(internship.id) ? (
                          <BookmarkCheck className="h-5 w-5" />
                        ) : (
                          <Bookmark className="h-5 w-5" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <Progress value={internship.matchScore} className="mb-4 h-2" />

                  <p className="text-muted-foreground mb-4">{internship.description}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{internship.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{internship.stipend}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{internship.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Deadline: {internship.deadline}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">{internship.sector}</Badge>
                    <Badge variant="outline">{internship.mode}</Badge>
                    <Badge variant="outline">{internship.type}</Badge>
                    {internship.skills.map((skill: string) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 bg-transparent border-primary text-primary hover:bg-primary hover:text-white"
                    >
                      Read More
                    </Button>
                    <Button
                      className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                      onClick={() => handleApplyNow(internship)}
                    >
                      Apply Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && selectedInternship && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Application Submitted!</CardTitle>
              <CardDescription>
                Your application for {selectedInternship.title} at {selectedInternship.company} has been submitted
                successfully.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-muted-foreground mb-4">
                  You will receive a confirmation email shortly with next steps.
                </p>
                <Button onClick={() => setShowApplyModal(false)} className="w-full">
                  Continue Browsing
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
