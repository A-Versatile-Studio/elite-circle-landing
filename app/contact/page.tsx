"use client"

import { useState } from "react"
import { SharedHeader } from "@/components/shared/header"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone, Clock, Send, MessageSquare, Headphones, FileQuestion } from "lucide-react"
import { Footer } from "@/components/shared/footer"
import { GridBackground } from "@/components/shared/GridBg"



function LightBeam() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute -top-[30%] -right-[20%] w-[80%] h-[80%] opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 30%, transparent 70%)',
          transform: 'rotate(-15deg)',
        }}
      />
    </div>
  )
}

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Our team typically responds within 24 hours",
    value: "support@elitecircle.com",
    action: "mailto:support@elitecircle.com"
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Mon-Fri from 9am to 6pm EST",
    value: "+1 (555) 123-4567",
    action: "tel:+15551234567"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Our headquarters",
    value: "123 Elite Street, New York, NY 10001",
    action: "#"
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "We're here to help",
    value: "Mon - Fri: 9:00 AM - 6:00 PM EST",
    action: null
  }
]

const supportCategories = [
  {
    icon: MessageSquare,
    title: "General Inquiry",
    description: "Questions about Elite Circle"
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "Issues with your account"
  },
  {
    icon: FileQuestion,
    title: "Event Related",
    description: "Questions about events"
  }
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-background">
      <SharedHeader />
      
      {/* Hero Section */}
      <section className="relative pt-40 lg:pt-24 overflow-hidden">
        <LightBeam />
        <GridBackground />
        
        <div className="relative z-10 mx-auto max-w-7xl px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-6">
              Customer Support
            </p>
            <h1 className="text-5xl lg:text-7xl font-sans font-light tracking-tight mb-8 leading-[1.1]">
              Get in <span className="font-serif italic">touch</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed font-sans max-w-xl">
              Have a question or need assistance? We're here to help. Reach out to our team and we'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="relative py-20 lg:py-20">
        <div className="mx-auto max-w-7xl px-8 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <div
                key={method.title}
                className="group relative p-8 rounded-2xl border border-border/30 hover:border-border/60 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Decorative corner */}
                <svg className="absolute top-0 right-0 w-20 h-20 opacity-5" viewBox="0 0 80 80">
                  <path d="M80 0 L80 80 L0 80" fill="none" stroke="currentColor" strokeWidth="1"/>
                </svg>
                
                <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
                  <method.icon className="w-5 h-5 text-foreground/70" />
                </div>
                
                <h3 className="font-sans text-lg mb-2">{method.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{method.description}</p>
                
                {method.action ? (
                  <a 
                    href={method.action}
                    className="text-sm font-sans text-foreground hover:text-muted-foreground transition-colors"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="text-sm font-sans text-foreground">{method.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-8 lg:px-12">
          <div className="grid lg:grid-cols-5 gap-16 lg:gap-24">
            {/* Left Side - Form Info */}
            <div className="lg:col-span-2">
              <p className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-6">
                Send a Message
              </p>
              <h2 className="text-3xl lg:text-4xl font-sans font-light tracking-tight mb-8">
                How can we <span className="font-serif italic">help</span> you?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-12">
                Fill out the form and our team will get back to you within 24 hours. For urgent matters, please call our support line directly.
              </p>

              {/* Support Categories */}
              <div className="space-y-4">
                <p className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground mb-4">
                  Support Categories
                </p>
                {supportCategories.map((category) => (
                  <button
                    key={category.title}
                    onClick={() => setFormData({ ...formData, category: category.title })}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 text-left ${
                      formData.category === category.title
                        ? "bg-secondary border-border/60"
                        : "bg-transparent border-border/30 hover:border-border/50"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                      formData.category === category.title ? "bg-foreground" : "bg-secondary"
                    }`}>
                      <category.icon className={`w-4 h-4 ${
                        formData.category === category.title ? "text-background" : "text-foreground/70"
                      }`} />
                    </div>
                    <div>
                      <p className="font-sans text-sm">{category.title}</p>
                      <p className="text-xs text-muted-foreground">{category.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="lg:col-span-3">
              <div className="relative rounded-2xl border border-border/30 p-8 lg:p-12">
                {/* Decorative SVG */}
                <svg className="absolute top-0 right-0 w-32 h-32 opacity-[0.03]" viewBox="0 0 128 128">
                  <circle cx="128" cy="0" r="100" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                  <circle cx="128" cy="0" r="80" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                  <circle cx="128" cy="0" r="60" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                </svg>

                {isSubmitted ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                      <Send className="w-6 h-6 text-foreground" />
                    </div>
                    <h3 className="text-2xl font-sans font-light mb-4">Message Sent</h3>
                    <p className="text-muted-foreground mb-8">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setIsSubmitted(false)
                        setFormData({ name: "", email: "", subject: "", category: "", message: "" })
                      }}
                    >
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs font-sans tracking-[0.1em] uppercase text-muted-foreground mb-3 block">
                          Full Name
                        </label>
                        <Input
                          type="text"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="bg-secondary/50 border-border/50 h-12 rounded-lg font-sans"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-xs font-sans tracking-[0.1em] uppercase text-muted-foreground mb-3 block">
                          Email Address
                        </label>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="bg-secondary/50 border-border/50 h-12 rounded-lg font-sans"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-sans tracking-[0.1em] uppercase text-muted-foreground mb-3 block">
                        Subject
                      </label>
                      <Input
                        type="text"
                        placeholder="How can we help?"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="bg-secondary/50 border-border/50 h-12 rounded-lg font-sans"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-xs font-sans tracking-[0.1em] uppercase text-muted-foreground mb-3 block">
                        Message
                      </label>
                      <Textarea
                        placeholder="Tell us more about your inquiry..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="bg-secondary/50 border-border/50 min-h-[160px] rounded-lg font-sans resize-none"
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-14 rounded-xl font-sans text-base"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-3">
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-3">
                          Send Message
                          <Send className="w-4 h-4" />
                        </span>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-8 lg:px-12">
          <div className="relative bg-card rounded-2xl border border-border/30 p-12 lg:p-16 overflow-hidden">
            <GridBackground />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl lg:text-3xl font-sans font-light mb-4">
                  Looking for quick <span className="font-serif italic">answers</span>?
                </h3>
                <p className="text-muted-foreground max-w-lg">
                  Check out our frequently asked questions for instant answers to common queries about membership, events, and more.
                </p>
              </div>
              <Button variant="outline" size="lg" className="shrink-0 h-14 px-8 rounded-xl font-sans">
                Visit Help Center
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
