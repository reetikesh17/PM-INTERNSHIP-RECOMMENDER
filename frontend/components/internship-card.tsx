"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { MapPin, Clock, DollarSign, Users, Calendar, TrendingUp, Bookmark, Building2, Star } from "lucide-react"
import { useState } from "react"

interface Internship {
  id: string
  title: string
  organization: string
  location: string
  stipend: string
  duration: string
  type: string
  matchScore: number
  description: string
  skills: string[]
  applicationDeadline: string
  postedDate: string
  applicants: number
  companyLogo?: string
  rating?: number
}

interface InternshipCardProps {
  internship: Internship
}

export function InternshipCard({ internship }: InternshipCardProps) {
  const [isSaved, setIsSaved] = useState(false)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    })
  }

  const getMatchColor = (score: number) => {
    if (score >= 90) return "bg-emerald-50 text-emerald-700 border-emerald-200"
    if (score >= 80) return "bg-blue-50 text-blue-700 border-blue-200"
    return "bg-amber-50 text-amber-700 border-amber-200"
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
  }

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 bg-gradient-to-br from-card to-muted/20 card-hover animate-scale-in">
      <CardHeader className="space-y-4 pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-border/50 flex items-center justify-center flex-shrink-0 group-hover:shadow-md transition-all duration-300">
              {internship.companyLogo ? (
                <img
                  src={internship.companyLogo || "/placeholder.svg"}
                  alt={`${internship.organization} logo`}
                  className="w-8 h-8 rounded-lg object-cover"
                />
              ) : (
                <Building2 className="h-6 w-6 text-primary" />
              )}
            </div>

            <div className="space-y-1 flex-1 min-w-0">
              <h3 className="font-semibold text-lg leading-tight text-balance font-poppins group-hover:text-primary transition-colors duration-200">
                {internship.title}
              </h3>
              <div className="flex items-center gap-2">
                <p className="text-muted-foreground font-medium">{internship.organization}</p>
                {internship.rating && (
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs text-muted-foreground">{internship.rating}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Badge className={`text-xs font-medium border ${getMatchColor(internship.matchScore)} shadow-sm`}>
              <TrendingUp className="h-3 w-3 mr-1" />
              {internship.matchScore}% Match
            </Badge>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-muted/50" onClick={handleSave}>
              <Bookmark
                className={`h-4 w-4 transition-all duration-200 ${
                  isSaved ? "fill-primary text-primary" : "text-muted-foreground hover:text-primary"
                }`}
              />
            </Button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{internship.description}</p>
      </CardHeader>

      <CardContent className="space-y-5 pb-4">
        {/* Key Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-200">
            <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
            <span className="truncate font-medium">{internship.location}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-200">
            <DollarSign className="h-4 w-4 text-secondary flex-shrink-0" />
            <span className="font-semibold text-secondary">{internship.stipend}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-200">
            <Clock className="h-4 w-4 text-accent flex-shrink-0" />
            <span className="font-medium">{internship.duration}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-200">
            <Users className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <span className="font-medium">{internship.applicants} applied</span>
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Required Skills</p>
          <div className="flex flex-wrap gap-2">
            {internship.skills.slice(0, 3).map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="text-xs px-3 py-1 bg-gradient-to-r from-secondary/10 to-primary/10 border-secondary/20 hover:from-secondary/20 hover:to-primary/20 transition-all duration-200"
              >
                {skill}
              </Badge>
            ))}
            {internship.skills.length > 3 && (
              <Badge
                variant="outline"
                className="text-xs px-3 py-1 border-primary/30 text-primary hover:bg-primary/5 transition-all duration-200"
              >
                +{internship.skills.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        {/* Deadline */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/20 p-2 rounded-lg">
          <Calendar className="h-3 w-3 text-primary" />
          <span className="font-medium">Apply by {formatDate(internship.applicationDeadline)}</span>
        </div>
      </CardContent>

      <CardFooter className="flex gap-3 pt-4 border-t border-border/30">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 bg-transparent hover:bg-muted/50 border-border/50 hover:border-primary/30 transition-all duration-200"
        >
          View Details
        </Button>
        <Button
          size="sm"
          className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-md hover:shadow-lg transition-all duration-300"
        >
          Apply Now
        </Button>
      </CardFooter>
    </Card>
  )
}
