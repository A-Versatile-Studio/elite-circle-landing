"use client"

import { useState, useRef, useEffect } from "react"
import { SharedHeader } from "@/components/shared/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, ArrowRight, Shield, X, CheckCircle2 } from "lucide-react"
import Link from "next/link"

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="verify-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#verify-grid)" />
      </svg>
      <div 
        className="absolute inset-0" 
        style={{
          background: 'radial-gradient(ellipse 100% 70% at 50% 0%, transparent 0%, var(--background) 70%)'
        }}
      />
    </div>
  )
}

function LightBeam() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[120%] h-[60%] opacity-25"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 40%, transparent 70%)',
        }}
      />
    </div>
  )
}

interface OTPModalProps {
  isOpen: boolean
  onClose: () => void
  phoneNumber: string
  onVerify: () => void
}

function OTPModal({ isOpen, onClose, phoneNumber, onVerify }: OTPModalProps) {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""])
  const [isVerifying, setIsVerifying] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const [error, setError] = useState("")
  const [resendTimer, setResendTimer] = useState(30)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (isOpen && inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen && resendTimer > 0) {
      const timer = setInterval(() => {
        setResendTimer((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [isOpen, resendTimer])

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return
    
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    setError("")

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData("text").slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return
    
    const newOtp = [...otp]
    pastedData.split("").forEach((char, index) => {
      if (index < 6) newOtp[index] = char
    })
    setOtp(newOtp)
  }

  const handleVerify = async () => {
    const otpValue = otp.join("")
    if (otpValue.length !== 6) {
      setError("Please enter all 6 digits")
      return
    }

    setIsVerifying(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    if (otpValue === "123456") {
      setIsVerified(true)
      setTimeout(() => {
        onVerify()
      }, 1500)
    } else {
      setError("Invalid OTP. Please try again.")
      setIsVerifying(false)
    }
  }

  const handleResend = () => {
    setResendTimer(30)
    setOtp(["", "", "", "", "", ""])
    setError("")
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md mx-4 bg-card border border-border/30 rounded-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        {/* Decorative elements */}
        <svg className="absolute top-0 left-0 w-24 h-24 opacity-[0.03]" viewBox="0 0 96 96">
          <circle cx="0" cy="0" r="80" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          <circle cx="0" cy="0" r="60" fill="none" stroke="currentColor" strokeWidth="0.5"/>
        </svg>
        <svg className="absolute bottom-0 right-0 w-24 h-24 opacity-[0.03]" viewBox="0 0 96 96">
          <circle cx="96" cy="96" r="80" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          <circle cx="96" cy="96" r="60" fill="none" stroke="currentColor" strokeWidth="0.5"/>
        </svg>

        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 lg:p-10">
          {isVerified ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-2xl font-sans font-light mb-3">Verified</h3>
              <p className="text-muted-foreground">
                Your phone number has been verified successfully.
              </p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-6 h-6 text-foreground/70" />
                </div>
                <h3 className="text-2xl font-sans font-light mb-3">
                  Enter <span className="font-serif italic">verification</span> code
                </h3>
                <p className="text-sm text-muted-foreground">
                  We've sent a 6-digit code to <span className="text-foreground">{phoneNumber}</span>
                </p>
              </div>

              {/* OTP Input */}
              <div className="flex justify-center gap-3 mb-6">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => { inputRefs.current[index] = el }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className={`w-12 h-14 text-center text-xl font-sans bg-secondary/50 border rounded-lg outline-none transition-all duration-200 ${
                      error 
                        ? "border-sold-out/50 focus:border-sold-out" 
                        : "border-border/50 focus:border-foreground/50"
                    }`}
                  />
                ))}
              </div>

              {/* Error message */}
              {error && (
                <p className="text-sm text-center mb-6" style={{ color: "var(--sold-out)" }}>
                  {error}
                </p>
              )}

              {/* Verify Button */}
              <Button 
                onClick={handleVerify}
                className="w-full h-12 rounded-xl font-sans"
                disabled={isVerifying}
              >
                {isVerifying ? (
                  <span className="flex items-center gap-3">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Verifying...
                  </span>
                ) : (
                  "Verify"
                )}
              </Button>

              {/* Resend */}
              <div className="text-center mt-6">
                {resendTimer > 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Resend code in <span className="text-foreground">{resendTimer}s</span>
                  </p>
                ) : (
                  <button 
                    onClick={handleResend}
                    className="text-sm text-foreground hover:text-muted-foreground transition-colors"
                  >
                    Resend code
                  </button>
                )}
              </div>

              {/* Test hint */}
              <p className="text-xs text-center text-muted-foreground/50 mt-6">
                Demo: Enter 123456 to verify
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function NumberVerificationPage() {
  const [phoneNumber, setPhoneNumber] = useState("")
  const [countryCode, setCountryCode] = useState("+1")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!phoneNumber || phoneNumber.length < 10) return

    setIsSending(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSending(false)
    setIsModalOpen(true)
  }

  const handleVerificationComplete = () => {
    setIsModalOpen(false)
    setIsComplete(true)
  }

  const formatPhoneDisplay = () => {
    return `${countryCode} ${phoneNumber}`
  }

  return (
    <main className="min-h-screen bg-background">
      <SharedHeader />
      
      <section className="relative min-h-screen flex items-center justify-center py-40 overflow-hidden">
        <LightBeam />
        <GridBackground />
        
        <div className="relative z-10 w-full max-w-lg mx-auto px-8">
          {isComplete ? (
            <div className="text-center">
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="w-10 h-10 text-foreground" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-sans font-light tracking-tight mb-4">
                You're all <span className="font-serif italic">set</span>
              </h1>
              <p className="text-muted-foreground mb-10">
                Your phone number has been verified. You can now access all features.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/">
                  <Button className="h-12 px-8 rounded-xl font-sans">
                    Go to Home
                  </Button>
                </Link>
                <Link href="/about-us">
                  <Button variant="outline" className="h-12 px-8 rounded-xl font-sans">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border/30 rounded-2xl p-8 lg:p-12 relative overflow-hidden">
              {/* Decorative SVG */}
              <svg className="absolute top-0 right-0 w-40 h-40 opacity-[0.02]" viewBox="0 0 160 160">
                <path d="M160 0 Q160 80 80 80 Q80 160 0 160" fill="none" stroke="currentColor" strokeWidth="1"/>
                <path d="M160 40 Q160 100 100 100 Q100 160 40 160" fill="none" stroke="currentColor" strokeWidth="1"/>
              </svg>
              <svg className="absolute bottom-0 left-0 w-32 h-32 opacity-[0.02]" viewBox="0 0 128 128">
                <circle cx="0" cy="128" r="100" fill="none" stroke="currentColor" strokeWidth="1"/>
                <circle cx="0" cy="128" r="70" fill="none" stroke="currentColor" strokeWidth="1"/>
              </svg>

              {/* Header */}
              <div className="text-center mb-10">
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mx-auto mb-6">
                  <Phone className="w-6 h-6 text-foreground/70" />
                </div>
                <h1 className="text-2xl lg:text-3xl font-sans font-light tracking-tight mb-3">
                  Verify your <span className="font-serif italic">number</span>
                </h1>
                <p className="text-sm text-muted-foreground">
                  Enter your phone number to receive a verification code
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSendOTP} className="space-y-6">
                <div>
                  <label className="text-xs font-sans tracking-[0.1em] uppercase text-muted-foreground mb-3 block">
                    Phone Number
                  </label>
                  <div className="flex gap-3">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="w-24 h-12 bg-secondary/50 border border-border/50 rounded-lg px-3 font-sans text-sm outline-none focus:border-foreground/50 transition-colors"
                    >
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+91">+91</option>
                      <option value="+61">+61</option>
                      <option value="+49">+49</option>
                      <option value="+33">+33</option>
                      <option value="+81">+81</option>
                      <option value="+86">+86</option>
                    </select>
                    <Input
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                      className="flex-1 bg-secondary/50 border-border/50 h-12 rounded-lg font-sans"
                      required
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 rounded-xl font-sans"
                  disabled={isSending || phoneNumber.length < 10}
                >
                  {isSending ? (
                    <span className="flex items-center gap-3">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-3">
                      Send Verification Code
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </form>

              {/* Security note */}
              <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-border/20">
                <Shield className="w-4 h-4 text-muted-foreground/50" />
                <p className="text-xs text-muted-foreground/50">
                  Your number is secured and will not be shared
                </p>
              </div>
            </div>
          )}

          {/* Back link */}
          {!isComplete && (
            <div className="text-center mt-8">
              <Link 
                href="/"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Back to home
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* OTP Modal */}
      <OTPModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        phoneNumber={formatPhoneDisplay()}
        onVerify={handleVerificationComplete}
      />
    </main>
  )
}
