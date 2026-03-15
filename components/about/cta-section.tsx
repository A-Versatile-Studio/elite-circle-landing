"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function AboutCtaSection() {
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
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-card overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      {/* Decorative light */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[60%]"
        style={{
          background: 'radial-gradient(ellipse 50% 70% at 50% 0%, rgba(255,255,255,0.05) 0%, transparent 70%)'
        }}
      />
      
      <div className="relative z-10 mx-auto max-w-4xl px-8 lg:px-12 text-center">
        <span 
          className={`inline-block text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Join Us
        </span>
        
        <h2 
          className={`text-3xl md:text-4xl lg:text-5xl font-sans font-light tracking-tight leading-[1.2] mb-8 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          Ready to join a community of{" "}
          <span className="font-serif italic">exceptional</span>{" "}
          individuals?
        </h2>

        <p 
          className={`text-lg text-muted-foreground font-sans font-light max-w-xl mx-auto mb-12 leading-relaxed transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          Apply for membership today and discover what happens when 
          ambition meets opportunity in the right environment.
        </p>

        <div 
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          <Button size="lg" className="h-14 px-10 text-base font-sans font-normal tracking-wide group">
            Apply for membership
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            variant="ghost" 
            size="lg" 
            className="h-14 px-10 text-base font-sans font-normal tracking-wide text-muted-foreground hover:text-foreground"
          >
            Explore events
          </Button>
        </div>

        {/* Trust indicators */}
        <div 
          className={`mt-20 pt-12 border-t border-border/30 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "800ms" }}
        >
          <p className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground/60 mb-6">
            Trusted by professionals from
          </p>
          <div className="flex flex-wrap justify-center gap-10 lg:gap-16">
            {["Google", "Goldman Sachs", "McKinsey", "Apple", "Sequoia"].map((company) => (
              <span 
                key={company} 
                className="text-sm font-sans text-muted-foreground/40"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
