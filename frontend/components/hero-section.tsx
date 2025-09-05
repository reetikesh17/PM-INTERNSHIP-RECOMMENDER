"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sparkles, Target, Users, TrendingUp } from "lucide-react"

export function HeroSection() {
  const router = useRouter()
  const [isReturningUser, setIsReturningUser] = useState(false)

  useEffect(() => {
    const hasVisited = localStorage.getItem("hasVisited")
    setIsReturningUser(!!hasVisited)
  }, [])

  const handleGetStarted = () => {
    if (isReturningUser) {
      router.push("/login")
    } else {
      localStorage.setItem("hasVisited", "true")
      router.push("/signup")
    }
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-8 animate-fade-in-up">
          <div className="space-y-6">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                    <Sparkles className="h-12 w-12 text-white" />
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary rounded-full flex items-center justify-center shadow-md animate-pulse">
                  <Target className="h-4 w-4 text-white" />
                </div>
                <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center shadow-md animate-pulse">
                  <TrendingUp className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>

            <Badge
              variant="secondary"
              className="text-sm px-6 py-2 bg-gradient-to-r from-secondary/10 to-primary/10 border-secondary/20"
            >
              <Users className="h-4 w-4 mr-2" />
              PM Internship Scheme
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight font-poppins">
              Personalized Internship Recommendations{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Powered by AI
              </span>
            </h1>

            <p className="text-xl text-foreground/80 max-w-3xl mx-auto text-pretty leading-relaxed font-medium">
              Discover the perfect internship opportunities tailored to your skills, interests, and career goals through
              our advanced AI matching system aligned with the Prime Minister's Internship Scheme.
            </p>
          </div>

          <div className="flex justify-center">
            <Button
              size="lg"
              className="text-xl px-12 py-8 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-scale-in"
              onClick={handleGetStarted}
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Get Started
            </Button>
          </div>

          <Card className="max-w-4xl mx-auto mt-16 shadow-xl border-0 bg-gradient-to-br from-card to-muted/30 card-hover">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6 text-left">
                  <div className="space-y-2">
                    <h2 className="text-3xl font-semibold font-poppins bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      About This Project
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                  </div>

                  <p className="text-foreground/70 leading-relaxed text-lg">
                    This AI-powered internship recommendation platform is designed to streamline the process of finding
                    the perfect internship opportunities under the Prime Minister's Internship Scheme. Our intelligent
                    system analyzes your educational background, skills, and preferences to match you with the most
                    suitable internships from government and private sector organizations.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <Badge variant="outline" className="px-3 py-1 border-primary/20 text-primary">
                      AI-Powered Matching
                    </Badge>
                    <Badge variant="outline" className="px-3 py-1 border-secondary/20 text-secondary">
                      Government Initiative
                    </Badge>
                    <Badge variant="outline" className="px-3 py-1 border-accent/20 text-accent">
                      Career Development
                    </Badge>
                    <Badge variant="outline" className="px-3 py-1 border-primary/20 text-primary">
                      Skill Enhancement
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/10 card-hover">
                    <div className="text-3xl font-bold text-primary font-poppins">10,000+</div>
                    <div className="text-sm text-foreground/60 font-medium">Active Internships</div>
                  </div>
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/10 card-hover">
                    <div className="text-3xl font-bold text-secondary font-poppins">500+</div>
                    <div className="text-sm text-foreground/60 font-medium">Partner Organizations</div>
                  </div>
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/10 card-hover">
                    <div className="text-3xl font-bold text-accent font-poppins">95%</div>
                    <div className="text-sm text-foreground/60 font-medium">Match Accuracy</div>
                  </div>
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10 card-hover">
                    <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-poppins">
                      24/7
                    </div>
                    <div className="text-sm text-foreground/60 font-medium">AI Support</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
