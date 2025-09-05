import { AuthGuard } from "@/components/auth-guard"
import { ProfileForm } from "@/components/profile-form"
import { Navbar } from "@/components/navbar"

export default function ProfilePage() {
  return (
    <AuthGuard requireAuth={true}>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-4xl mx-auto py-8 px-4">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold">Complete Your Profile</h1>
              <p className="text-muted-foreground text-lg">Help our AI find the perfect internship matches for you</p>
            </div>
            <ProfileForm />
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
