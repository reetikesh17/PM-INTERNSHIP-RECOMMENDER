"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { MapPin, Clock, DollarSign, Users, Calendar, Building, TrendingUp } from "lucide-react"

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
}

interface InternshipDetailsModalProps {
  internship: Internship | null
  isOpen: boolean
  onClose: () => void
}

export function InternshipDetailsModal({ internship, isOpen, onClose }: InternshipDetailsModalProps) {
  if (!internship) return null

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <DialogTitle className="text-2xl">{internship.title}</DialogTitle>
              <DialogDescription className="text-lg font-medium">{internship.organization}</DialogDescription>
            </div>
            <Badge className="bg-primary/10 text-primary border-primary/20">
              <TrendingUp className="h-3 w-3 mr-1" />
              {internship.matchScore}% Match
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Key Information */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Location</p>
                <p className="text-sm text-muted-foreground">{internship.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <DollarSign className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Stipend</p>
                <p className="text-sm text-primary font-medium">{internship.stipend}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Duration</p>
                <p className="text-sm text-muted-foreground">{internship.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Building className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Type</p>
                <p className="text-sm text-muted-foreground">{internship.type}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Description */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">About this Internship</h3>
            <p className="text-muted-foreground leading-relaxed">{internship.description}</p>
          </div>

          {/* Skills Required */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Skills Required</h3>
            <div className="flex flex-wrap gap-2">
              {internship.skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Application Info */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Application Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">Deadline</p>
                  <p className="text-muted-foreground">{formatDate(internship.applicationDeadline)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">Applicants</p>
                  <p className="text-muted-foreground">{internship.applicants} applied</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">Posted</p>
                  <p className="text-muted-foreground">{formatDate(internship.postedDate)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
              Close
            </Button>
            <Button className="flex-1">Apply Now</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
