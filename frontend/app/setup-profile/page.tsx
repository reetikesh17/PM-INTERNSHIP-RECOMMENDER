"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, CheckCircle2 } from "lucide-react"

const skillsBysector = {
  HR: ["Recruitment", "Employee Relations", "Training & Development", "Performance Management"],
  IT: ["Programming", "Database Management", "System Administration", "Cybersecurity"],
  Management: ["Project Management", "Team Leadership", "Strategic Planning", "Operations"],
  Finance: ["Financial Analysis", "Accounting", "Investment Banking", "Risk Management"],
  Consulting: ["Business Analysis", "Problem Solving", "Client Management", "Research"],
  Sales: ["Lead Generation", "Customer Relations", "Negotiation", "Market Research"],
  Medicine: ["Patient Care", "Medical Research", "Clinical Skills", "Healthcare Administration"],
}

export default function SetupProfilePage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    sectors: [] as string[],
    skills: [] as string[],
    location: "",
    mode: "",
    type: "",
  })

  const sectorOptions = ["HR", "IT", "Management", "Finance", "Consulting", "Sales", "Medicine"]

  const locationOptions = ["Delhi", "NCR", "Gurugram", "Bangalore", "Hyderabad", "Mumbai", "Pune", "Chennai"]

  const modeOptions = ["Online", "Offline", "Hybrid"]

  const typeOptions = ["Full time", "Part time"]

  const getAvailableSkills = () => {
    const availableSkills = new Set<string>()
    formData.sectors.forEach((sector) => {
      skillsBysector[sector as keyof typeof skillsBysector]?.forEach((skill) => availableSkills.add(skill))
    })
    return Array.from(availableSkills)
  }

  const handleSectorToggle = (sector: string) => {
    setFormData((prev) => {
      const newSectors = prev.sectors.includes(sector)
        ? prev.sectors.filter((s) => s !== sector)
        : [...prev.sectors, sector]

      // Clear skills that are no longer available
      const availableSkills = new Set<string>()
      newSectors.forEach((s) => {
        skillsBysector[s as keyof typeof skillsBysector]?.forEach((skill) => availableSkills.add(skill))
      })

      const validSkills = prev.skills.filter((skill) => availableSkills.has(skill))

      return {
        ...prev,
        sectors: newSectors,
        skills: validSkills,
      }
    })
  }

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter((s) => s !== skill) : [...prev.skills, skill],
    }))
  }

  const validateStep = () => {
    switch (currentStep) {
      case 1:
        if (formData.sectors.length === 0) {
          setError("Please select at least one sector")
          return false
        }
        break
      case 2:
        if (formData.skills.length === 0) {
          setError("Please select at least one skill")
          return false
        }
        break
      case 3:
        if (!formData.location) {
          setError("Please select a location")
          return false
        }
        break
      case 4:
        if (!formData.mode) {
          setError("Please select internship mode")
          return false
        }
        break
      case 5:
        if (!formData.type) {
          setError("Please select internship type")
          return false
        }
        break
    }
    setError("")
    return true
  }

  const handleNext = () => {
    if (validateStep()) {
      if (currentStep < 5) {
        setCurrentStep(currentStep + 1)
      } else {
        handleSubmit()
      }
    }
  }

  const handleSubmit = () => {
    setIsLoading(true)
    // Store user preferences for matching algorithm
    localStorage.setItem("userPreferences", JSON.stringify(formData))

    setTimeout(() => {
      setIsLoading(false)
      router.push("/results")
    }, 2000)
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const progress = (currentStep / 5) * 100

  const stepTitles = [
    "Choose Your Sectors",
    "Select Your Skills",
    "Pick Your Location",
    "Internship Mode",
    "Internship Type",
  ]

  const stepDescriptions = [
    "Which sectors interest you the most?",
    "What skills do you want to develop?",
    "Where would you like to work?",
    "How would you prefer to work?",
    "What type of commitment works for you?",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <h1 className="text-4xl font-bold mb-2 font-poppins bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Let's Find Your Perfect Internship
          </h1>
          <p className="text-muted-foreground text-lg">Answer a few questions to get personalized recommendations</p>
          <div className="mt-6 max-w-md mx-auto">
            <Progress value={progress} className="w-full h-3" />
            <p className="text-sm text-muted-foreground mt-2">Question {currentStep} of 5</p>
          </div>
        </div>

        {/* Question Card */}
        <Card className="shadow-xl border-0 bg-gradient-to-br from-card to-muted/30 animate-scale-in">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl font-semibold font-poppins">{stepTitles[currentStep - 1]}</CardTitle>
            <CardDescription className="text-lg">{stepDescriptions[currentStep - 1]}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <Alert variant="destructive" className="animate-fade-in-up">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Step 1: Sectors */}
            {currentStep === 1 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {sectorOptions.map((sector) => (
                  <Card
                    key={sector}
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                      formData.sectors.includes(sector)
                        ? "bg-gradient-to-br from-primary/10 to-secondary/10 border-primary shadow-md"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => handleSectorToggle(sector)}
                  >
                    <CardContent className="p-6 text-center">
                      {formData.sectors.includes(sector) && (
                        <CheckCircle2 className="h-6 w-6 text-primary mx-auto mb-2" />
                      )}
                      <h3 className="font-semibold text-lg">{sector}</h3>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Step 2: Skills */}
            {currentStep === 2 && (
              <div className="space-y-4">
                {formData.sectors.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>Please select sectors first to see available skills</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {getAvailableSkills().map((skill) => (
                      <Card
                        key={skill}
                        className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                          formData.skills.includes(skill)
                            ? "bg-gradient-to-br from-primary/10 to-secondary/10 border-primary shadow-md"
                            : "hover:border-primary/50"
                        }`}
                        onClick={() => handleSkillToggle(skill)}
                      >
                        <CardContent className="p-4 flex items-center space-x-3">
                          {formData.skills.includes(skill) && (
                            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                          )}
                          <span className="font-medium">{skill}</span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Location */}
            {currentStep === 3 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {locationOptions.map((location) => (
                  <Card
                    key={location}
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                      formData.location === location
                        ? "bg-gradient-to-br from-primary/10 to-secondary/10 border-primary shadow-md"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => setFormData((prev) => ({ ...prev, location }))}
                  >
                    <CardContent className="p-4 text-center">
                      {formData.location === location && <CheckCircle2 className="h-5 w-5 text-primary mx-auto mb-2" />}
                      <span className="font-medium">{location}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Step 4: Mode */}
            {currentStep === 4 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {modeOptions.map((mode) => (
                  <Card
                    key={mode}
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                      formData.mode === mode
                        ? "bg-gradient-to-br from-primary/10 to-secondary/10 border-primary shadow-md"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => setFormData((prev) => ({ ...prev, mode }))}
                  >
                    <CardContent className="p-8 text-center">
                      {formData.mode === mode && <CheckCircle2 className="h-6 w-6 text-primary mx-auto mb-3" />}
                      <h3 className="font-semibold text-xl mb-2">{mode}</h3>
                      <p className="text-sm text-muted-foreground">
                        {mode === "Online" && "Work from anywhere"}
                        {mode === "Offline" && "Work from office"}
                        {mode === "Hybrid" && "Mix of both"}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Step 5: Type */}
            {currentStep === 5 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {typeOptions.map((type) => (
                  <Card
                    key={type}
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                      formData.type === type
                        ? "bg-gradient-to-br from-primary/10 to-secondary/10 border-primary shadow-md"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => setFormData((prev) => ({ ...prev, type }))}
                  >
                    <CardContent className="p-8 text-center">
                      {formData.type === type && <CheckCircle2 className="h-6 w-6 text-primary mx-auto mb-3" />}
                      <h3 className="font-semibold text-xl mb-2">{type}</h3>
                      <p className="text-sm text-muted-foreground">
                        {type === "Full time" && "40+ hours per week"}
                        {type === "Part time" && "Less than 40 hours per week"}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 1}
                className="px-8 bg-transparent"
              >
                Back
              </Button>

              <Button
                onClick={handleNext}
                disabled={isLoading}
                className="px-8 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              >
                {isLoading ? "Finding Matches..." : currentStep === 5 ? "Get My Recommendations" : "Next"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
