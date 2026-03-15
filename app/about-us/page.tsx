import { SharedHeader } from "@/components/shared/header"
import { AboutHeroSection } from "@/components/about/hero-section"
import { MissionSection } from "@/components/about/mission-section"
import { StorySection } from "@/components/about/story-section"
import { TeamSection } from "@/components/about/team-section"
import { AboutCtaSection } from "@/components/about/cta-section"
import { Footer } from "@/components/shared/footer"

export const metadata = {
  title: "About Us | Elite Circle",
  description: "Learn about Elite Circle - our mission, values, story, and the team behind the world's most exclusive professional networking platform.",
}

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-background">
      <SharedHeader />
      <AboutHeroSection />
      <MissionSection />
      <StorySection />
      <TeamSection />
      <AboutCtaSection />
      <Footer />
    </main>
  )
}
