"use client"

import { useEffect, useRef, useState } from "react"

const timeline = [
  {
    year: "2019",
    title: "The Beginning",
    description: "Founded in San Francisco with a simple idea: bring together ambitious people who share similar values and goals."
  },
  {
    year: "2020",
    title: "Going Virtual",
    description: "Pivoted to virtual events during challenging times, maintaining connections across borders and time zones."
  },
  {
    year: "2021",
    title: "Global Expansion",
    description: "Launched in 50 new cities worldwide, bringing our curated experience to professionals across continents."
  },
  {
    year: "2022",
    title: "Platform Evolution",
    description: "Introduced our proprietary matching algorithm, ensuring every event connects the right people."
  },
  {
    year: "2023",
    title: "Community First",
    description: "Reached 50,000 members globally, hosted over 10,000 events, and facilitated countless meaningful connections."
  },
  {
    year: "2024",
    title: "The Future",
    description: "Expanding into new verticals and introducing exclusive experiences for our most engaged members."
  }
]

export function StorySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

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
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-card overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-8 lg:px-12">
        {/* Section header */}
        <div className="max-w-2xl mb-24">
          <span 
            className={`inline-block text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Our Story
          </span>
          
          <h2 
            className={`text-3xl md:text-4xl lg:text-5xl font-sans font-light tracking-tight leading-[1.2] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            A journey of{" "}
            <span className="font-serif italic">meaningful</span>{" "}
            connections
          </h2>
        </div>

        {/* Timeline */}
        <div className="grid lg:grid-cols-[300px,1fr] gap-16 lg:gap-24">
          {/* Year selector */}
          <div 
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <div className="lg:sticky lg:top-32 space-y-2">
              {timeline.map((item, index) => (
                <button
                  key={item.year}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left px-6 py-4 transition-all duration-300 group ${
                    activeIndex === index 
                      ? "bg-secondary" 
                      : "hover:bg-secondary/50"
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <span className={`text-2xl font-sans font-light tracking-tight transition-colors duration-300 ${
                      activeIndex === index ? "text-foreground" : "text-muted-foreground"
                    }`}>
                      {item.year}
                    </span>
                    <div className={`h-px flex-1 transition-all duration-300 ${
                      activeIndex === index ? "bg-foreground/30 scale-x-100" : "bg-transparent scale-x-0"
                    }`} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div 
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
            style={{ transitionDelay: "600ms" }}
          >
            <div className="lg:pt-4">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`transition-all duration-500 ${
                    activeIndex === index 
                      ? "opacity-100 translate-y-0" 
                      : "opacity-0 translate-y-4 absolute pointer-events-none"
                  }`}
                >
                  <h3 className="text-2xl md:text-3xl font-sans font-light tracking-tight mb-6">
                    {item.title}
                  </h3>
                  <p className="text-lg text-muted-foreground font-sans font-light leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
