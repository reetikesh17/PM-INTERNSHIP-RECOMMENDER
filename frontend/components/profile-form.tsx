"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Upload, X, Plus } from "lucide-react"

export function ProfileForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [customSkill, setCustomSkill] = useState("")
  const [selectedDomains, setSelectedDomains] = useState<string[]>([])
  const [resumeFile, setResumeFile] = useState<File | null>(null)

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const predefinedSkills = [
    "JavaScript",
    "Python",
    "Java",
    "React",
    "Node.js",
    "SQL",
    "HTML/CSS",
    "Machine Learning",
    "Data Analysis",
    "UI/UX Design",
    "Project Management",
    "Digital Marketing",
    "Content Writing",
    "Graphic Design",
    "Photography",
  ]

  const domains = [
    "Technology",
    "Finance",
    "Healthcare",
    "Education",
    "Marketing",
    "Design",
    "Engineering",
    "Research",
    "Consulting",
    "Non-Profit",
    "Media",
    "Government",
    "Startups",
    "E-commerce",
  ]

  const locations = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Pune",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Remote",
    "Any Location",
  ]

  const addSkill = (skill: string) => {
    if (!selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill])
    }
  }

  const removeSkill = (skill: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill))
  }

  const addCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills([...selectedSkills, customSkill.trim()])
      setCustomSkill("")
    }
  }

  const toggleDomain = (domain: string) => {
    if (selectedDomains.includes(domain)) {
      setSelectedDomains(selectedDomains.filter((d) => d !== domain))
    } else {
      setSelectedDomains([...selectedDomains, domain])
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setResumeFile(file)
    }
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>
                Step {currentStep} of {totalSteps}
              </span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Step 1: Personal Information */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Tell us about yourself</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="Enter your first name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Enter your last name" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="your.email@university.edu" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+91 98765 43210" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Write a brief description about yourself, your interests, and career goals..."
                className="min-h-[100px]"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Academic Details */}
      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Academic Information</CardTitle>
            <CardDescription>Your educational background</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="university">University/College</Label>
              <Input id="university" placeholder="Enter your institution name" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="degree">Degree</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your degree" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="btech">B.Tech</SelectItem>
                    <SelectItem value="bsc">B.Sc</SelectItem>
                    <SelectItem value="bcom">B.Com</SelectItem>
                    <SelectItem value="ba">B.A</SelectItem>
                    <SelectItem value="mtech">M.Tech</SelectItem>
                    <SelectItem value="msc">M.Sc</SelectItem>
                    <SelectItem value="mba">MBA</SelectItem>
                    <SelectItem value="ma">M.A</SelectItem>
                    <SelectItem value="phd">PhD</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="major">Major/Specialization</Label>
                <Input id="major" placeholder="e.g., Computer Science" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="year">Current Year</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1st Year</SelectItem>
                    <SelectItem value="2">2nd Year</SelectItem>
                    <SelectItem value="3">3rd Year</SelectItem>
                    <SelectItem value="4">4th Year</SelectItem>
                    <SelectItem value="final">Final Year</SelectItem>
                    <SelectItem value="graduate">Graduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="gpa">GPA/Percentage</Label>
                <Input id="gpa" placeholder="e.g., 8.5 or 85%" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="graduation">Expected Graduation</Label>
                <Input id="graduation" type="month" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Skills & Domains */}
      {currentStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Skills & Interests</CardTitle>
            <CardDescription>Select your skills and preferred domains</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Skills Section */}
            <div className="space-y-4">
              <Label>Technical & Professional Skills</Label>

              {/* Selected Skills */}
              {selectedSkills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedSkills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                      {skill}
                      <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => removeSkill(skill)} />
                    </Badge>
                  ))}
                </div>
              )}

              {/* Add Custom Skill */}
              <div className="flex gap-2">
                <Input
                  placeholder="Add a custom skill"
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addCustomSkill()}
                />
                <Button type="button" variant="outline" size="icon" onClick={addCustomSkill}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {/* Predefined Skills */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Popular Skills</Label>
                <div className="flex flex-wrap gap-2">
                  {predefinedSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant={selectedSkills.includes(skill) ? "default" : "outline"}
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                      onClick={() => addSkill(skill)}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Domains Section */}
            <div className="space-y-4">
              <Label>Preferred Domains</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {domains.map((domain) => (
                  <Badge
                    key={domain}
                    variant={selectedDomains.includes(domain) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground justify-center py-2"
                    onClick={() => toggleDomain(domain)}
                  >
                    {domain}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Preferences & Resume */}
      {currentStep === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Preferences & Resume</CardTitle>
            <CardDescription>Final details to complete your profile</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Location Preferences */}
            <div className="space-y-4">
              <Label>Location Preferences</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select preferred location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location.toLowerCase().replace(" ", "-")}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Internship Preferences */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Preferred Duration</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-2">1-2 months</SelectItem>
                    <SelectItem value="3-4">3-4 months</SelectItem>
                    <SelectItem value="5-6">5-6 months</SelectItem>
                    <SelectItem value="6+">6+ months</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="stipend">Expected Stipend (₹/month)</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unpaid">Unpaid</SelectItem>
                    <SelectItem value="5000">₹5,000 - ₹10,000</SelectItem>
                    <SelectItem value="10000">₹10,000 - ₹20,000</SelectItem>
                    <SelectItem value="20000">₹20,000 - ₹30,000</SelectItem>
                    <SelectItem value="30000">₹30,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Resume Upload */}
            <div className="space-y-4">
              <Label>Resume Upload</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center space-y-4">
                {resumeFile ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2">
                      <Upload className="h-5 w-5 text-primary" />
                      <span className="font-medium">{resumeFile.name}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">File uploaded successfully</p>
                    <Button variant="outline" size="sm" onClick={() => setResumeFile(null)}>
                      Remove File
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto" />
                    <div>
                      <p className="font-medium">Upload your resume</p>
                      <p className="text-sm text-muted-foreground">PDF, DOC, or DOCX (Max 5MB)</p>
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="resume-upload"
                    />
                    <Button variant="outline" asChild>
                      <label htmlFor="resume-upload" className="cursor-pointer">
                        Choose File
                      </label>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
          Previous
        </Button>

        {currentStep < totalSteps ? (
          <Button onClick={nextStep}>Next Step</Button>
        ) : (
          <Button className="bg-primary hover:bg-primary/90">Complete Profile</Button>
        )}
      </div>
    </div>
  )
}
