import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw, Settings } from "lucide-react"

export function RecommendationsHeader() {
  return (
    <div className="space-y-6 mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">AI Recommendations</h1>
          <p className="text-muted-foreground text-lg">
            Personalized internship opportunities based on your profile and preferences
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Preferences
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Badge variant="secondary" className="text-sm px-3 py-1">
          24 New Matches
        </Badge>
        <Badge variant="outline" className="text-sm px-3 py-1">
          95% Match Accuracy
        </Badge>
        <Badge variant="outline" className="text-sm px-3 py-1">
          Updated 2 hours ago
        </Badge>
      </div>
    </div>
  )
}
