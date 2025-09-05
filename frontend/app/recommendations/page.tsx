import { AuthGuard } from "@/components/auth-guard"
import { Navbar } from "@/components/navbar"
import { RecommendationsGrid } from "@/components/recommendations-grid"
import { RecommendationsHeader } from "@/components/recommendations-header"

export default function RecommendationsPage() {
  return (
    <AuthGuard requireAuth={true}>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-7xl mx-auto py-8 px-4">
          <RecommendationsHeader />
          <RecommendationsGrid />
        </main>
      </div>
    </AuthGuard>
  )
}
