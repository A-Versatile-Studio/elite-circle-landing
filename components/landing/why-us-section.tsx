"use client"

import { useRef, useEffect, useState } from "react"

const features = [
  {
    number: "01",
    title: "Verified Members",
    description: "Every member goes through a thorough verification process to ensure authenticity.",
    stat: "100%",
    statLabel: "Verified",
  },
  {
    number: "02",
    title: "Curated Matching",
    description: "Our algorithm matches you with individuals who share your interests and goals.",
    stat: "94%",
    statLabel: "Match rate",
  },
  {
    number: "03",
    title: "Premium Venues",
    description: "Access exclusive venues carefully selected to facilitate meaningful interactions.",
    stat: "200+",
    statLabel: "Venues",
  },
  {
    number: "04",
    title: "Time Efficient",
    description: "No endless swiping. Meet real people at structured events designed for quality.",
    stat: "3hrs",
    statLabel: "Avg event",
  },
  {
    number: "05",
    title: "Global Network",
    description: "Connect with professionals across 48 cities worldwide. Opportunities everywhere.",
    stat: "48",
    statLabel: "Cities",
  },
  {
    number: "06",
    title: "Lasting Connections",
    description: "Build relationships that extend beyond the event. Community that grows with you.",
    stat: "87%",
    statLabel: "Return rate",
  },
]

function FeatureCard({
  feature,
  index,
  isVisible,
}: {
  feature: (typeof features)[0]
  index: number
  isVisible: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`group relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-full border-t border-border/30 pt-8 pb-12">
        {/* Number */}
        <div className="absolute top-8 right-0 text-[10px] text-muted-foreground/40 tracking-[0.2em] font-sans">
          {feature.number}
        </div>

        {/* Stat - Large number display */}
        <div className="mb-8">
          <div 
            className={`text-5xl md:text-6xl font-light tracking-tighter font-sans transition-all duration-500 ${
              isHovered ? "opacity-100" : "opacity-20"
            }`}
          >
            {feature.stat}
          </div>
          <div className="text-[10px] text-muted-foreground/60 tracking-[0.2em] uppercase font-sans mt-1">
            {feature.statLabel}
          </div>
        </div>

        {/* Content */}
        <h3 className="text-lg font-light mb-3 font-sans tracking-tight">
          {feature.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-sm font-sans pr-8">
          {feature.description}
        </p>

        {/* Hover line indicator */}
        <div 
          className={`absolute bottom-0 left-0 h-[1px] bg-foreground transition-all duration-500 ${
            isHovered ? "w-16" : "w-0"
          }`}
        />
      </div>
    </div>
  )
}

export function WhyUsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="why-us" ref={sectionRef} className="py-40 lg:py-56 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <div>
            <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-6 block font-sans">
              Why Elite Circle
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight font-sans">
              Why choose <span className="font-serif italic text-muted-foreground/70">us</span>
            </h2>
          </div>
          <div className="lg:pt-12">
            <p className="text-lg text-muted-foreground leading-relaxed font-sans max-w-lg">
              We are not just another networking platform. We are building a community of exceptional individuals committed to mutual growth and authentic connections.
            </p>
          </div>
        </div>

        {/* Features Grid - 3x2 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-0">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} isVisible={isVisible} />
          ))}
        </div>

        {/* Bottom border */}
        <div className="border-t border-border/30 mt-0" />

        {/* Trust Indicators */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-12 text-muted-foreground/40">
          {[
            { label: "SSL Secured", value: "256-bit" },
            { label: "GDPR", value: "Compliant" },
            { label: "Rating", value: "4.9/5" },
            { label: "Members", value: "2,400+" },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-xs tracking-[0.2em] uppercase font-sans mb-1">{item.label}</div>
              <div className="text-sm text-muted-foreground font-sans">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
