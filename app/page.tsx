import { SharedHeader } from "@/components/shared/header"
import { HeroSection } from "@/components/landing/hero-section"
import { HowItWorksSection } from "@/components/landing/how-it-works-section"
import { EventsSection } from "@/components/landing/events-section"
import { WhyUsSection } from "@/components/landing/why-us-section"
import { CTASection } from "@/components/landing/cta-section"
import { Footer } from "@/components/shared/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <SharedHeader />
      <HeroSection />
      <HowItWorksSection />
      <EventsSection />
      <WhyUsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
