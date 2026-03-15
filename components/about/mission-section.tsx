"use client"

import { useEffect, useRef, useState } from "react"

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="mission-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mission-grid)" />
      </svg>
    </div>
  )
}

const values = [
  {
    number: "01",
    title: "Authenticity",
    description: "We create environments where people can be their genuine selves, fostering connections built on truth rather than pretense."
  },
  {
    number: "02",
    title: "Excellence",
    description: "Every event, every interaction, every detail is crafted with meticulous attention to deliver experiences worthy of our members."
  },
  {
    number: "03",
    title: "Connection",
    description: "We believe that meaningful relationships are the foundation of both personal fulfillment and professional success."
  },
  {
    number: "04",
    title: "Privacy",
    description: "What happens at Elite Circle stays at Elite Circle. We protect our members' privacy with the utmost discretion."
  }
]

export function MissionSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      <GridBackground />
      
      <div className="relative z-10 mx-auto max-w-7xl px-8 lg:px-12">
        {/* Mission Statement */}
        <div className="max-w-4xl mb-40">
          <span 
            className={`inline-block text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Our Mission
          </span>
          
          <h2 
            className={`text-3xl md:text-4xl lg:text-5xl font-sans font-light tracking-tight leading-[1.2] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            To create the world&apos;s most valuable network of{" "}
            <span className="font-serif italic">like-minded individuals</span>, 
            where every connection has the potential to transform lives and shape industries.
          </h2>
        </div>

        {/* Values Grid */}
        <div>
          <span 
            className={`inline-block text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-16 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            Our Values
          </span>

          <div className="grid md:grid-cols-2 gap-px bg-border/30">
            {values.map((value, index) => (
              <div 
                key={value.number}
                className={`bg-background p-12 lg:p-16 group transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${500 + index * 100}ms` }}
              >
                <span className="text-xs font-sans tracking-[0.2em] text-muted-foreground/50 mb-6 block">
                  {value.number}
                </span>
                <h3 className="text-2xl font-sans font-light tracking-tight mb-4 group-hover:translate-x-2 transition-transform duration-300">
                  {value.title}
                </h3>
                <p className="text-muted-foreground font-sans font-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
