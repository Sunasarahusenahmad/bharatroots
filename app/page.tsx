import { HeroSection } from "@/components/hero-section"
import { ExploreSection } from "@/components/explore-section"
import { VirtualHeritageSection } from "@/components/virtual-heritage-section"
import { AIStorytellingSection } from "@/components/ai-storytelling-section"
import { GamifiedLearningSection } from "@/components/gamified-learning-section"
import { CommunitySection } from "@/components/community-section"
import { FestivalCalendarSection } from "@/components/festival-calendar-section"
import { ImpactSection } from "@/components/impact-section"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <ExploreSection />
        <VirtualHeritageSection />
        <AIStorytellingSection />
        <GamifiedLearningSection />
        <CommunitySection />
        <FestivalCalendarSection />
        <ImpactSection />
      </main>
    </div>
  )
}
