import { Button } from "@/components/ui/button"

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-saffron to-gold rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">BR</span>
          </div>
          <span className="text-xl font-bold text-foreground">BharatRoots</span>
        </div>

        <div className="hidden md:flex items-center space-x-6">
          <a href="#explore" className="text-muted-foreground hover:text-foreground transition-colors">
            Explore
          </a>
          <a href="#heritage" className="text-muted-foreground hover:text-foreground transition-colors">
            Heritage
          </a>
          <a href="#learn" className="text-muted-foreground hover:text-foreground transition-colors">
            Learn
          </a>
          <a href="#community" className="text-muted-foreground hover:text-foreground transition-colors">
            Community
          </a>
        </div>

        <Button className="bg-saffron hover:bg-saffron/90 text-white">Join the Movement</Button>
      </div>
    </nav>
  )
}
