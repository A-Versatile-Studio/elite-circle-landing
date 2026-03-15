"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Calendar } from "lucide-react"
import Link from "next/link"

interface Event {
  id: number
  title: string
  date: string
  time: string
  location: string
  city: string
  totalSeats: number
  bookedSeats: number
  category: string
  image: string
}

const events: Event[] = [
  {
    id: 1,
    title: "Tech Founders Dinner",
    date: "Mar 28, 2026",
    time: "7:00 PM",
    location: "The Private Room",
    city: "San Francisco",
    totalSeats: 12,
    bookedSeats: 9,
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 2,
    title: "Creative Directors Meetup",
    date: "Apr 04, 2026",
    time: "6:30 PM",
    location: "Studio Loft",
    city: "New York",
    totalSeats: 20,
    bookedSeats: 14,
    category: "Networking",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Investment Circle",
    date: "Apr 12, 2026",
    time: "8:00 PM",
    location: "Members Club",
    city: "London",
    totalSeats: 16,
    bookedSeats: 16,
    category: "Finance",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&h=400&fit=crop&q=80",
  },
]

function SeatDots({ total, booked }: { total: number; booked: number }) {
  const availableSeats = total - booked
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-sans">
        <span className="text-muted-foreground tracking-wide uppercase">Seats</span>
        <span className="text-foreground">{availableSeats} available</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {Array.from({ length: total }).map((_, i) => {
          const isBooked = i < booked
          return (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                !isBooked 
                  ? "bg-foreground/15" 
                  : "bg-foreground shadow-[0_0_6px_rgba(255,255,255,0.4)]"
              }`}
            />
          )
        })}
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground/60 tracking-wide uppercase font-sans">
        <span>{booked} booked</span>
        <span>{total} total</span>
      </div>
    </div>
  )
}

function EventCard({ event, index }: { event: Event; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150)
        }
      },
      { threshold: 0.2 }
    )

    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [index])

  const availableSeats = event.totalSeats - event.bookedSeats
  const isSoldOut = availableSeats === 0

  // Different SVG patterns for each card

  return (
    <div
      ref={cardRef}
      className={`group relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`relative overflow-hidden rounded-xl bg-card transition-all duration-500 h-full flex flex-col ${
          isHovered ? "shadow-2xl shadow-white/5" : ""
        }`}
      >
        <div className={`relative h-64 overflow-hidden`}>
          <img
            src={event.image}
            alt={event.title}
            className={`w-full h-full object-cover transition-transform duration-700`}
            />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-card via-card/60 to-transparent" />
          
          {/* Unique corner shape overlay */}
          <svg className="absolute bottom-0 left-0 w-full h-16 text-card" viewBox="0 0 400 60" preserveAspectRatio="none">
            <path d="M 0 60 L 0 30 Q 200 0 400 30 L 400 60 Z" fill="currentColor"/>
          </svg>

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="text-[10px] tracking-[0.2em] uppercase font-sans px-3 py-1.5 rounded-lg bg-foreground/90 text-background backdrop-blur-sm">
              {event.category}
            </span>
          </div>

          {/* Sold out badge */}
          {isSoldOut && (
            <div className="absolute top-4 right-4">
              <span className="text-[10px] tracking-[0.2em] uppercase font-sans px-3 py-1.5 rounded-lg bg-background/80 text-foreground border border-foreground/20 backdrop-blur-sm">
                Sold out
              </span>
            </div>
          )}

          {/* Decorative line accent on image */}
          {/* <div className={`absolute top-0 right-0 w-px bg-foreground/20 transition-all duration-500 ${
            isHovered ? "h-full" : "h-0"
          }`}/> */}
        </div>

        {/* Content Section */}
        <div className="relative p-6 flex-1 flex flex-col">
      <svg key="bottom-2" className="absolute right-2 -top-5 w-18 h-18 opacity-15 pointer-events-none" viewBox="0 0 100 100">
      <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="1"/>
      <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="1"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" strokeWidth="0.5"/>
      <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" strokeWidth="0.5"/>
    </svg>
          <h3 className="text-xl font-light mb-4 font-sans tracking-tight">{event.title}</h3>

          <div className="space-y-2 text-sm text-muted-foreground font-sans mb-6">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 opacity-40" />
              <span className="tracking-wide">
                {event.date} at {event.time}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 opacity-40" />
              <span className="tracking-wide">
                {event.location}, {event.city}
              </span>
            </div>
          </div>

          {/* Seat dots visualization */}
          <div className="mt-auto pt-6 border-t border-foreground/5">
            <SeatDots total={event.totalSeats} booked={event.bookedSeats} />
          </div>
    <svg key="pattern-1" className="absolute -left-24 -bottom-4 opacity-[0.08] -rotate-90 w-42 h-42 opacity pointer-events-none" viewBox="0 0 200 200">
      <path d="M 100 100 m -80 0 a 80 80 0 1 0 160 0" fill="none" stroke="currentColor" strokeWidth="1"/>
      <path d="M 100 100 m -60 0 a 60 60 0 1 0 120 0" fill="none" stroke="currentColor" strokeWidth="1"/>
      <path d="M 100 100 m -40 0 a 40 40 0 1 0 80 0" fill="none" stroke="currentColor" strokeWidth="1"/>
      <path d="M 100 100 m -20 0 a 20 20 0 1 0 40 0" fill="none" stroke="currentColor" strokeWidth="1"/>
    </svg>
        </div>

        {/* CTA */}
        <div className="p-6 pt-0">
          <Button
            className={`w-full h-12 font-sans font-normal tracking-wide transition-all duration-300 rounded-lg ${
              isSoldOut ? "opacity-50" : ""
            }`}
            variant={isSoldOut ? "secondary" : "default"}
            disabled={isSoldOut}
          >
            {isSoldOut ? "Join waitlist" : "Book your seat"}
            {!isSoldOut && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </div>
        <div 
          className={`absolute bottom-0 left-0 right-0 h-px bg-foreground/30 transition-all duration-500 opacity-100`}
        />
      </div>
    </div>
  )
}

export function EventsSection() {
  return (
    <section id="events" className="py-40 lg:py-56">
      <div className="mx-auto max-w-7xl px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-6 block font-sans">Upcoming</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight font-sans">
              Latest <span className="font-serif italic text-muted-foreground/70">events</span>
            </h2>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group font-sans tracking-wide"
          >
            View all events
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
