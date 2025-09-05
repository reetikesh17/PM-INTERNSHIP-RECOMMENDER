"use client"

import { useState, useMemo } from "react"
import { InternshipCard } from "@/components/internship-card"
import { SearchAndFilters } from "@/components/search-and-filters"

// Mock data for internships
const mockInternships = [
  {
    id: "1",
    title: "Software Development Intern",
    organization: "TechCorp India",
    location: "Bangalore, Karnataka",
    stipend: "₹25,000/month",
    duration: "6 months",
    type: "Full-time",
    matchScore: 95,
    description:
      "Work on cutting-edge web applications using React and Node.js. Perfect for computer science students.",
    skills: ["React", "JavaScript", "Node.js", "MongoDB"],
    applicationDeadline: "2024-02-15",
    postedDate: "2024-01-10",
    applicants: 45,
  },
  {
    id: "2",
    title: "Data Science Intern",
    organization: "Analytics Pro",
    location: "Mumbai, Maharashtra",
    stipend: "₹30,000/month",
    duration: "4 months",
    type: "Full-time",
    matchScore: 92,
    description: "Analyze large datasets and build machine learning models for business insights.",
    skills: ["Python", "Machine Learning", "SQL", "Pandas"],
    applicationDeadline: "2024-02-20",
    postedDate: "2024-01-12",
    applicants: 67,
  },
  {
    id: "3",
    title: "UI/UX Design Intern",
    organization: "Creative Studios",
    location: "Delhi, NCR",
    stipend: "₹20,000/month",
    duration: "3 months",
    type: "Full-time",
    matchScore: 88,
    description: "Design user interfaces and experiences for mobile and web applications.",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
    applicationDeadline: "2024-02-18",
    postedDate: "2024-01-08",
    applicants: 32,
  },
  {
    id: "4",
    title: "Digital Marketing Intern",
    organization: "Growth Marketing Co.",
    location: "Pune, Maharashtra",
    stipend: "₹18,000/month",
    duration: "4 months",
    type: "Full-time",
    matchScore: 85,
    description: "Execute digital marketing campaigns across social media and search platforms.",
    skills: ["Social Media", "Google Ads", "Content Creation", "Analytics"],
    applicationDeadline: "2024-02-25",
    postedDate: "2024-01-15",
    applicants: 28,
  },
  {
    id: "5",
    title: "Research Intern",
    organization: "Innovation Labs",
    location: "Hyderabad, Telangana",
    stipend: "₹22,000/month",
    duration: "5 months",
    type: "Full-time",
    matchScore: 90,
    description: "Conduct research on emerging technologies and publish findings in academic journals.",
    skills: ["Research Methods", "Technical Writing", "Data Analysis", "Literature Review"],
    applicationDeadline: "2024-02-22",
    postedDate: "2024-01-11",
    applicants: 19,
  },
  {
    id: "6",
    title: "Finance Intern",
    organization: "Capital Advisors",
    location: "Chennai, Tamil Nadu",
    stipend: "₹28,000/month",
    duration: "6 months",
    type: "Full-time",
    matchScore: 87,
    description: "Support financial analysis and investment research for client portfolios.",
    skills: ["Financial Modeling", "Excel", "Bloomberg Terminal", "Risk Analysis"],
    applicationDeadline: "2024-02-28",
    postedDate: "2024-01-14",
    applicants: 41,
  },
]

interface FilterState {
  search: string
  domain: string
  location: string
  stipendRange: string
  duration: string
  type: string
}

export function RecommendationsGrid() {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    domain: "",
    location: "",
    stipendRange: "",
    duration: "",
    type: "",
  })

  const filteredInternships = useMemo(() => {
    return mockInternships.filter((internship) => {
      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        const matchesSearch =
          internship.title.toLowerCase().includes(searchTerm) ||
          internship.organization.toLowerCase().includes(searchTerm) ||
          internship.description.toLowerCase().includes(searchTerm) ||
          internship.skills.some((skill) => skill.toLowerCase().includes(searchTerm))

        if (!matchesSearch) return false
      }

      // Domain filter (map internship titles to domains)
      if (filters.domain) {
        const domainMapping: Record<string, string[]> = {
          Technology: ["Software Development", "Data Science", "Research"],
          Design: ["UI/UX Design"],
          Marketing: ["Digital Marketing"],
          Finance: ["Finance"],
        }

        const internshipDomains = Object.entries(domainMapping).find(([domain, titles]) =>
          titles.some((title) => internship.title.includes(title)),
        )?.[0]

        if (internshipDomains !== filters.domain) return false
      }

      // Location filter
      if (filters.location && internship.location !== filters.location) {
        return false
      }

      // Stipend range filter
      if (filters.stipendRange) {
        const [min, max] = filters.stipendRange.split("-").map(Number)
        const stipendAmount = Number.parseInt(internship.stipend.replace(/[₹,/month]/g, ""))

        if (stipendAmount < min || (max < 999999 && stipendAmount > max)) {
          return false
        }
      }

      // Duration filter
      if (filters.duration) {
        if (filters.duration === "6+ months") {
          const months = Number.parseInt(internship.duration)
          if (months < 6) return false
        } else if (!internship.duration.includes(filters.duration.split(" ")[0])) {
          return false
        }
      }

      // Type filter
      if (filters.type && internship.type !== filters.type) {
        return false
      }

      return true
    })
  }, [filters])

  return (
    <div className="space-y-6">
      <SearchAndFilters onFiltersChange={setFilters} resultsCount={filteredInternships.length} />

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          {filters.search || Object.values(filters).some((f) => f !== "") ? "Filtered Results" : "Top Matches for You"}
        </h2>
      </div>

      {filteredInternships.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInternships.map((internship) => (
            <InternshipCard key={internship.id} internship={internship} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 space-y-4">
          <div className="text-muted-foreground text-lg">No internships match your current filters</div>
          <p className="text-sm text-muted-foreground">Try adjusting your search criteria or clearing some filters</p>
        </div>
      )}
    </div>
  )
}
