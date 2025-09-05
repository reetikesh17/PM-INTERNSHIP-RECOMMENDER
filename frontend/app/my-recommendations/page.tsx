"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, DollarSign, Building2, Star, ExternalLink } from "lucide-react"

export default function MyRecommendationsPage() {
  // Mock data for exactly 5 personalized recommendations
  const recommendations = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "TechCorp Solutions",
      location: "Mumbai",
      type: "On-site",
      duration: "3 months",
      stipend: "₹25,000/month",
      matchScore: 95,
      skills: ["React", "JavaScript", "UI/UX Design"],
      description: "Work on cutting-edge web applications using React and modern JavaScript frameworks.",
      sector: "Technology",
      posted: "2 days ago",
    },
    {
      id: 2,
      title: "Data Analytics Intern",
      company: "DataInsights Pvt Ltd",
      location: "Bangalore",
      type: "Hybrid",
      duration: "4 months",
      stipend: "₹30,000/month",
      matchScore: 92,
      skills: ["Python", "Data Analysis", "Machine Learning"],
      description: "Analyze large datasets and build predictive models for business insights.",
      sector: "Technology",
      posted: "1 day ago",
    },
    {
      id: 3,
      title: "Digital Marketing Intern",
      company: "GrowthHackers Inc",
      location: "Delhi",
      type: "On-site",
      duration: "3 months",
      stipend: "₹20,000/month",
      matchScore: 88,
      skills: ["Digital Marketing", "Content Writing", "Project Management"],
      description: "Create and execute digital marketing campaigns across multiple channels.",
      sector: "Marketing",
      posted: "3 days ago",
    },
    {
      id: 4,
      title: "Product Management Intern",
      company: "InnovateLabs",
      location: "Pune",
      type: "On-site",
      duration: "6 months",
      stipend: "₹35,000/month",
      matchScore: 85,
      skills: ["Business Analysis", "Project Management", "UI/UX Design"],
      description: "Support product development lifecycle and work with cross-functional teams.",
      sector: "Technology",
      posted: "1 week ago",
    },
    {
      id: 5,
      title: "Finance Analyst Intern",
      company: "FinanceFirst Corp",
      location: "Mumbai",
      type: "On-site",
      duration: "4 months",
      stipend: "₹28,000/month",
      matchScore: 82,
      skills: ["Finance", "Business Analysis", "Accounting"],
      description: "Assist in financial modeling, analysis, and reporting for investment decisions.",
      sector: "Finance",
      posted: "5 days ago",
    },
  ]

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Your Personalized Recommendations</h1>
              <p className="text-muted-foreground mt-1">
                Based on your profile, we found 5 perfect internship matches for you
              </p>
            </div>
            <Link href="/profile">
              <Button variant="outline">Edit Profile</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {recommendations.map((internship, index) => (
            <Card key={internship.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <CardTitle className="text-xl">{internship.title}</CardTitle>
                      <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                        #{index + 1} Match
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        <span className="font-medium">{internship.company}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{internship.location}</span>
                      </div>
                      <Badge variant="outline">{internship.type}</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-bold text-accent">{internship.matchScore}% Match</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{internship.posted}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">{internship.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {internship.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{internship.stipend}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{internship.duration}</span>
                      </div>
                      <Badge variant="outline">{internship.sector}</Badge>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm">Apply Now</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Section */}
        <div className="mt-12 text-center">
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Want More Options?</CardTitle>
              <CardDescription>Explore our full database of internship opportunities</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/recommendations">
                <Button className="w-full">Browse All Internships</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
