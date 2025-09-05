import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Target, User, Info, Menu } from "lucide-react"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300">
              <span className="text-primary-foreground font-bold text-sm">AI</span>
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              InternMatch
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            <Link
              href="/"
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium hover:text-primary hover:bg-muted/50 transition-all duration-200"
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
            <Link
              href="/recommendations"
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium hover:text-primary hover:bg-muted/50 transition-all duration-200"
            >
              <Target className="h-4 w-4" />
              <span>Recommendations</span>
            </Link>
            <Link
              href="/profile"
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium hover:text-primary hover:bg-muted/50 transition-all duration-200"
            >
              <User className="h-4 w-4" />
              <span>Profile</span>
            </Link>
            <Link
              href="/about"
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium hover:text-primary hover:bg-muted/50 transition-all duration-200"
            >
              <Info className="h-4 w-4" />
              <span>About</span>
            </Link>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            className="border-primary/20 text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-200 bg-transparent"
            asChild
          >
            <Link href="/login">Login</Link>
          </Button>
          <Button
            size="sm"
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-md hover:shadow-lg transition-all duration-300"
            asChild
          >
            <Link href="/signup">Sign Up</Link>
          </Button>

          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </nav>
  )
}
