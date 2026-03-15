"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { GridBackground } from "../shared/GridBg"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
}

function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const particleCount = 40
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.5,
    }))

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    canvas.addEventListener("mousemove", handleMouseMove)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      const particles = particlesRef.current
      const mouse = mouseRef.current

      particles.forEach((particle, i) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.offsetWidth) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.offsetHeight) particle.vy *= -1

        particles.forEach((other, j) => {
          if (i >= j) return
          const dx = particle.x - other.x
          const dy = particle.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.04 * (1 - distance / 100)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })

        const mdx = particle.x - mouse.x
        const mdy = particle.y - mouse.y
        const mDistance = Math.sqrt(mdx * mdx + mdy * mdy)

        if (mDistance < 120) {
          ctx.beginPath()
          ctx.moveTo(particle.x, particle.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - mDistance / 120)})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(255, 255, 255, 0.2)"
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      canvas.removeEventListener("mousemove", handleMouseMove)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-50" />
}

function FloatingAvatars() {
  const avatars = [
    { delay: 0, x: "8%", y: "28%", size: 44 },
    { delay: 0.5, x: "88%", y: "25%", size: 38 },
    { delay: 1, x: "12%", y: "68%", size: 48 },
    { delay: 1.5, x: "90%", y: "65%", size: 40 },
    { delay: 2, x: "4%", y: "48%", size: 32 },
  ]

  return (
    <>
      {avatars.map((avatar, i) => (
        <div
          key={i}
          className="absolute border border-border/30 bg-secondary/20 backdrop-blur-sm flex items-center justify-center rounded-full"
          style={{
            left: avatar.x,
            top: avatar.y,
            width: avatar.size,
            height: avatar.size,
            animation: `float 8s ease-in-out infinite, fadeIn 1s ease-out forwards`,
            animationDelay: `${avatar.delay + 1.5}s, ${avatar.delay + 1.5}s`,
            opacity: 0,
          }}
        >
          <span className="text-[10px] text-muted-foreground/60 font-medium uppercase">
            {String.fromCharCode(65 + i)}
          </span>
        </div>
      ))}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 0.5; }
        }
      `}</style>
    </>
  )
}

function LightBeam() {
  const [lightVisible, setLightVisible] = useState(false)
  
  useEffect(() => {
    // Light appears first
    const timer = setTimeout(() => setLightVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main intense light beam from top-left covering 70% */}
      <div 
        className={`absolute -top-[30%] -left-[20%] w-full h-[140%] transition-opacity duration-1000 ${
          lightVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `
            radial-gradient(
              ellipse 80% 60% at 15% 15%,
              rgba(255, 255, 255, 0.50) 0%,
              rgba(255, 255, 255, 0.40) 20%,
              rgba(255, 255, 255, 0.30) 40%,
              rgba(255, 255, 255, 0.20) 60%,
              transparent 100%
            )
          `,
          transform: 'rotate(-12deg)',
        }}
      />
      
      {/* Secondary bright core */}
      <div 
        className={`absolute -top-[15%] -left-[10%] w-[70%] h-[100%] transition-opacity duration-1000 delay-200 ${
          lightVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `
            radial-gradient(
              ellipse 60% 50% at 20% 20%,
              rgba(255, 255, 255, 0.15) 0%,
              rgba(255, 255, 255, 0.08) 30%,
              transparent 70%
            )
          `,
          transform: 'rotate(-8deg)',
        }}
      />
      
      {/* Intense center glow */}
      <div 
        className={`absolute top-0 left-0 w-[50%] h-[60%] transition-opacity duration-700 ${
          lightVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `
            radial-gradient(
              ellipse 40% 35% at 10% 10%,
              rgba(255, 255, 255, 0.25) 0%,
              rgba(255, 255, 255, 0.1) 40%,
              transparent 100%
            )
          `,
        }}
      />
      
      {/* Subtle beam rays */}
      <div 
        className={`absolute top-0 left-0 w-[200%] h-[2px] transition-opacity duration-1000 delay-500 ${
          lightVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: 'linear-gradient(90deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 30%, transparent 60%)',
          transform: 'rotate(32deg) translateY(150px)',
          transformOrigin: '0 0',
        }}
      />
      <div 
        className={`absolute top-0 left-0 w-[180%] h-[1px] transition-opacity duration-1000 delay-700 ${
          lightVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.03) 40%, transparent 70%)',
          transform: 'rotate(38deg) translateY(250px)',
          transformOrigin: '0 0',
        }}
      />
    </div>
  )
}

export function HeroSection() {
  const [contentVisible, setContentVisible] = useState(false)

  useEffect(() => {
    // Content appears after light beam (delayed by 800ms)
    const timer = setTimeout(() => setContentVisible(true), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-40">
      {/* Light beam background - appears first */}
      <LightBeam />
      {/* <div className={`transition-all ${
            contentVisible ? "opacity-100" : "opacity-0"
          }`}>
      <GridBackground />
      </div> */}
      <div className="absolute inset-0">
      </div>
      <div className="absolute inset-0">
        <NetworkCanvas />
        <FloatingAvatars />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-8 lg:px-16 text-center">
        <div
          className={`transition-all duration-1000 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/80 bg-secondary/20 backdrop-blur-sm mb-16">
            <span className="w-1.5 h-1.5 rounded-full bg-foreground/80 animate-pulse" />
            <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-sans">
              Curated connections
            </span>
          </div>

          {/* Headline with gradient that interacts with light */}
          <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-light tracking-tight leading-[1.20] mb-10 font-sans">
            <span 
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.1) 30%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.7) 70%, rgba(255,255,255,1) 100%)',
              }}
            >
              Where minds
            </span>
            <span 
              className="block font-serif italic bg-clip-text text-transparent -mt-6"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.1) 30%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.7) 70%, rgba(255,255,255,1) 100%)',
              }}
            >
              converge
            </span>
          </h1>

          {/* Subheadline with gradient */}
          <p 
            className="max-w-4xl mx-auto text-lg md:text-xl leading-relaxed mb-16 font-sans bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.5) 60%, rgba(255,255,255,0.4) 100%)',
            }}
          >
            Join exclusive offline gatherings designed to connect like-minded professionals. 
            Register, book your seat, and build meaningful relationships.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Button size="lg" className="h-14 px-12 text-base font-sans font-normal tracking-wide group rounded-lg">
              Explore events
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-12 text-base font-sans font-normal tracking-wide border-border/50 bg-transparent hover:bg-secondary/30 rounded-lg">
              Learn more
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div
          className={`mt-40 grid grid-cols-3 gap-16 md:gap-24 transition-all duration-1000 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          {[
            { value: "2,400+", label: "Members" },
            { value: "150+", label: "Events" },
            { value: "48", label: "Cities" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-5xl font-light tracking-tight mb-3 font-sans">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-[0.2em] font-sans">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
        <div className="w-5 h-9 rounded-full border border-white flex items-start justify-center p-1.5">
          <div className="w-0.5 h-2 rounded-full bg-white animate-bounce" />
        </div>
      </div>
    </section>
  )
}
