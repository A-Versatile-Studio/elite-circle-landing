"use client"

import { useEffect, useRef, useState } from "react"
import { UserPlus, Search, CalendarCheck, Users } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Create your profile",
    description: "Sign up and tell us about your interests, industry, and what kind of connections you're looking for.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Discover events",
    description: "Browse curated events tailored to your preferences. From intimate dinners to professional mixers.",
    icon: Search,
  },
  {
    number: "03",
    title: "Reserve your spot",
    description: "Book your seat at exclusive gatherings. Limited capacity ensures quality interactions.",
    icon: CalendarCheck,
  },
  {
    number: "04",
    title: "Connect in person",
    description: "Meet like-minded professionals face to face. Build relationships that matter.",
    icon: Users,
  },
]

function StepCard({ step, isActive, index }: { step: (typeof steps)[0]; isActive: boolean; index: number }) {
  const Icon = step.icon

  return (
    <div
      className={`relative py-16 transition-all duration-700 ${
        isActive ? "opacity-100" : "opacity-20"
      }`}
    >
      <div className="flex items-start gap-8">
        <div
          className={`flex-shrink-0 w-16 h-16 flex items-center justify-center transition-all duration-500 ${
            isActive ? "bg-foreground text-background" : "bg-secondary text-muted-foreground"
          }`}
        >
          <Icon className="w-7 h-7" />
        </div>
        <div className="flex-1 pt-1">
          <div className="text-xs text-muted-foreground mb-3 tracking-[0.2em] uppercase font-sans">Step {step.number}</div>
          <h3 className="text-2xl font-light mb-4 font-sans tracking-tight">{step.title}</h3>
          <p className="text-muted-foreground leading-relaxed font-sans max-w-md">{step.description}</p>
        </div>
      </div>
    </div>
  )
}

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !cardsRef.current) return

      const section = sectionRef.current
      const cards = cardsRef.current
      const sectionRect = section.getBoundingClientRect()
      const cardsChildren = cards.children

      // Find which card is most visible
      let activeIndex = 0
      let maxVisibility = 0

      Array.from(cardsChildren).forEach((card, index) => {
        const rect = card.getBoundingClientRect()
        const cardCenter = rect.top + rect.height / 3
        const viewportCenter = window.innerHeight / 2
        const distance = Math.abs(cardCenter - viewportCenter)
        const visibility = 1 - Math.min(distance / (window.innerHeight / 2), 1)

        if (visibility > maxVisibility) {
          maxVisibility = visibility
          activeIndex = index
        }
      })

      setActiveStep(activeIndex)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-40 lg:py-56">
      <div className="mx-auto max-w-7xl px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32">
          {/* Left - Sticky Content with all step titles */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="mb-8">
              <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-sans">The process</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-10 font-sans">
              How it <span className="font-serif italic text-muted-foreground/70">works</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-16 font-sans">
              A seamless journey from registration to meaningful connections.
            </p>

            {/* All step titles */}
            <div className="space-y-0">
              {steps.map((step, i) => (
                <button
                  key={step.number}
                  className={`w-full text-left py-5 border-t border-border/30 transition-all duration-500 group ${
                    i === activeStep ? "opacity-100" : "opacity-30 hover:opacity-50"
                  }`}
                  onClick={() => {
                    const cards = cardsRef.current?.children[i] as HTMLElement
                    if (cards) {
                      cards.scrollIntoView({ behavior: 'smooth', block: 'center' })
                    }
                  }}
                >
                  <div className="flex items-center gap-6">
                    <span className="text-xs text-muted-foreground tracking-[0.2em] font-sans w-8">{step.number}</span>
                    <span className={`text-lg font-light font-sans tracking-tight transition-all duration-500 ${
                      i === activeStep ? "translate-x-2" : ""
                    }`}>
                      {step.title}
                    </span>
                    <div className={`ml-auto w-8 h-[1px] bg-foreground transition-all duration-500 ${
                      i === activeStep ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                    }`} style={{ transformOrigin: 'left' }} />
                  </div>
                </button>
              ))}
              <div className="border-t border-border/30" />
            </div>
          </div>

          {/* Right - Scrollable Cards */}
          <div ref={cardsRef} className="space-y-0">
            {steps.map((step, index) => (
              <StepCard key={step.number} step={step} isActive={index === activeStep} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
