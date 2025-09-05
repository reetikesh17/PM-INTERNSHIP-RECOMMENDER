import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function FeaturesSection() {
  const features = [
    {
      title: "AI-Powered Matching",
      description:
        "Our advanced algorithms analyze your profile, skills, and preferences to recommend the most suitable internship opportunities.",
      icon: "🤖",
    },
    {
      title: "Comprehensive Profiles",
      description:
        "Build detailed profiles showcasing your academic background, skills, projects, and career aspirations.",
      icon: "👤",
    },
    {
      title: "Real-time Updates",
      description:
        "Get instant notifications about new opportunities that match your criteria and application status updates.",
      icon: "⚡",
    },
    {
      title: "Smart Filtering",
      description:
        "Filter opportunities by location, domain, stipend, duration, and other preferences to find your perfect match.",
      icon: "🔍",
    },
    {
      title: "Application Tracking",
      description:
        "Track all your applications in one place with status updates and feedback from potential employers.",
      icon: "📊",
    },
    {
      title: "Career Guidance",
      description:
        "Access personalized career advice and resources to help you make informed decisions about your future.",
      icon: "🎯",
    },
  ]

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">Why Choose Our Platform?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the future of internship discovery with our comprehensive AI-driven platform
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="text-3xl mb-2">{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
