"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-40 lg:py-56 rounded-2xl">
      <div className="mx-auto max-w-7xl px-8 lg:px-12">
        <div className="relative overflow-hidden border border-border/50 bg-card">
          {/* Grid Pattern */}
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.015]"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <pattern id="cta-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-grid)" />
          </svg>

          {/* Decorative circles */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-foreground/3 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-foreground/3 blur-3xl" />

          {/* Content */}
          <div className="relative z-10 px-10 py-24 lg:px-20 lg:py-32 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 border border-border/50 bg-secondary/20 mb-12">
              <span className="w-1.5 h-1.5 bg-foreground/60 animate-pulse" />
              <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-sans">Limited spots available</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8 font-sans">
              Ready to join the
              <br />
              <span className="font-serif italic text-muted-foreground/70">Elite Circle?</span>
            </h2>

            {/* Description */}
            <p className="max-w-xl mx-auto text-lg text-muted-foreground mb-14 leading-relaxed font-sans">
              Start connecting with like-minded professionals today. Your next meaningful connection is just one event away.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-14 px-12 text-base font-sans font-normal tracking-wide">
                Get started now
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-12 text-base font-sans font-normal tracking-wide border-border/50 bg-transparent hover:bg-secondary/30">
                Schedule a call
              </Button>
            </div>

            {/* Trust Text */}
            <p className="mt-14 text-sm text-muted-foreground/60 font-sans tracking-wide">Join 2,400+ professionals already in the circle</p>

            {/* Avatars */}
            <div className="flex items-center justify-center mt-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-9 h-9 bg-secondary border-2 border-card flex items-center justify-center text-xs text-muted-foreground/60 font-sans"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="ml-5 flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-3.5 h-3.5 text-foreground/60" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
                <span className="ml-2 text-sm text-muted-foreground/60 font-sans">4.9/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
