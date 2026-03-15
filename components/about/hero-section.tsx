"use client"

import { useEffect, useState } from "react"

function LightBeam() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Primary intense beam from top-right */}
      <div 
        className="absolute top-0 right-0 w-[120%] h-[100%]"
        style={{
          background: `
            radial-gradient(ellipse 70% 60% at 85% -10%, rgba(255,255,255,0.25) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 5%, rgba(255,255,255,0.2) 0%, transparent 50%),
            radial-gradient(ellipse 90% 70% at 90% 0%, rgba(255,255,255,0.12) 0%, transparent 70%)
          `
        }}
      />
      {/* Secondary glow layer */}
      <div 
        className="absolute top-0 right-0 w-full h-full opacity-60"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 75% 10%, rgba(255,255,255,0.08) 0%, transparent 60%)'
        }}
      />
    </div>
  )
}

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="about-hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#about-hero-grid)" />
      </svg>
      <div 
        className="absolute inset-0" 
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 100%, var(--background) 0%, transparent 70%)'
        }}
      />
    </div>
  )
}

export function AboutHeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
      <GridBackground />
      <LightBeam />
      
      <div className="relative z-10 mx-auto max-w-7xl px-8 lg:px-12 py-32 lg:py-40">
        <div className="max-w-4xl mx-auto text-center">
          {/* Breadcrumb */}
          <div 
            className={`mb-10 transition-all duration-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <span className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
              About Us
            </span>
          </div>

          {/* Main headline */}
          <h1 
            className={`text-5xl md:text-6xl lg:text-7xl font-sans font-light tracking-tight mb-10 leading-[1.1] transition-all duration-1000 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <span 
              className="inline-block"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.9) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Building bridges
            </span>
            <br />
            <span className="text-muted-foreground">between </span>
            <span className="font-serif italic">extraordinary</span>
            <span className="text-muted-foreground"> minds</span>
          </h1>

          {/* Subtitle */}
          <p 
            className={`text-lg md:text-xl text-muted-foreground font-sans font-light max-w-2xl mx-auto leading-relaxed mb-16 transition-all duration-1000 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "600ms" }}
          >
            We believe the most meaningful connections happen in person. 
            Elite Circle creates spaces where ambition meets opportunity, 
            and where your next partnership is just a conversation away.
          </p>

          {/* Stats */}
          <div 
            className={`flex flex-wrap justify-center gap-16 lg:gap-24 transition-all duration-1000 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "800ms" }}
          >
            {[
              { value: "2019", label: "Founded" },
              { value: "50K+", label: "Members" },
              { value: "200+", label: "Cities" },
              { value: "12K+", label: "Events hosted" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-sans font-light tracking-tight mb-2">
                  {stat.value}
                </div>
                <div className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "1200ms" }}
      >
        <div className="w-px h-16 bg-gradient-to-b from-foreground/30 to-transparent" />
      </div>
    </section>
  )
}
