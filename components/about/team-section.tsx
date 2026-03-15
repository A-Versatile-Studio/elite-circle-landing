"use client"

import { useEffect, useRef, useState } from "react"

const team = [
  {
    name: "Alexandra Chen",
    role: "Co-Founder & CEO",
    bio: "Former Goldman Sachs VP. Stanford MBA. Passionate about building communities.",
    initials: "AC"
  },
  {
    name: "Marcus Williams",
    role: "Co-Founder & CTO",
    bio: "Ex-Google engineer. MIT graduate. Building the infrastructure for meaningful connections.",
    initials: "MW"
  },
  {
    name: "Sarah Mitchell",
    role: "Chief Experience Officer",
    bio: "Former Soho House Director. Expert in creating unforgettable member experiences.",
    initials: "SM"
  },
  {
    name: "David Park",
    role: "VP of Growth",
    bio: "Previously led growth at Airbnb. Scaling our community across the globe.",
    initials: "DP"
  },
  {
    name: "Elena Rodriguez",
    role: "Head of Events",
    bio: "15 years in luxury hospitality. Curating our signature event experiences.",
    initials: "ER"
  },
  {
    name: "James Liu",
    role: "VP of Engineering",
    bio: "Ex-Stripe. Building technology that brings people together.",
    initials: "JL"
  }
]

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="team-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#team-grid)" />
      </svg>
    </div>
  )
}

export function TeamSection() {
  const [isVisible, setIsVisible] = useState(false)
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
    <section ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      <GridBackground />
      
      <div className="relative z-10 mx-auto max-w-7xl px-8 lg:px-12">
        {/* Section header */}
        <div className="max-w-2xl mb-24">
          <span 
            className={`inline-block text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Leadership
          </span>
          
          <h2 
            className={`text-3xl md:text-4xl lg:text-5xl font-sans font-light tracking-tight leading-[1.2] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            The people behind the{" "}
            <span className="font-serif italic">connections</span>
          </h2>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/20">
          {team.map((member, index) => (
            <div
              key={member.name}
              className={`bg-background p-10 lg:p-12 group cursor-pointer transition-all duration-700 hover:bg-card ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Avatar placeholder */}
              <div className="w-20 h-20 mb-8 border border-border/50 flex items-center justify-center group-hover:border-foreground/30 transition-colors duration-300">
                <span className="text-lg font-sans font-light text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {member.initials}
                </span>
              </div>

              {/* Info */}
              <h3 className="text-xl font-sans font-light tracking-tight mb-2 group-hover:translate-x-1 transition-transform duration-300">
                {member.name}
              </h3>
              <p className="text-sm text-muted-foreground font-sans tracking-wide mb-4">
                {member.role}
              </p>
              <p className="text-sm text-muted-foreground/70 font-sans font-light leading-relaxed">
                {member.bio}
              </p>

              {/* Hover line */}
              <div className="mt-8 h-px w-0 bg-foreground/20 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
