
"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, MessageCircle, ChevronDown } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const [tagline, setTagline] = useState("")
  const fullTagline = "Transforming Spaces Into Experiences"

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setTagline(fullTagline.slice(0, i))
      i++
      if (i > fullTagline.length) clearInterval(interval)
    }, 100)
    return () => clearInterval(interval)
  }, [])

  const heroBg = PlaceHolderImages.find(img => img.id === 'hero-bg')
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile')

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with parallax-ready setup */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBg?.imageUrl || ""}
          alt="Luxury Interior"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      <div className="container relative z-10 px-6 flex flex-col items-center text-center">
        {/* Profile with gold ring */}
        <div className="relative mb-8 reveal-up animate-fade-in">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 border border-primary/30 relative">
            <div className="absolute inset-0 rounded-full border border-primary animate-pulse glow-ring" />
            <div className="w-full h-full rounded-full overflow-hidden relative">
              <Image
                src={profileImg?.imageUrl || ""}
                alt="Mirza Zisan"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-8xl lg:text-9xl font-headline font-bold mb-4 tracking-tighter animate-slide-up">
          <span className="text-gold-gradient">Mirza Zisan</span>
        </h1>

        <p className="text-lg md:text-2xl font-headline italic mb-2 tracking-wide text-primary h-8">
          {tagline}
          <span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse" />
        </p>

        <p className="text-muted-foreground tracking-[0.3em] uppercase text-xs md:text-sm mb-10 stagger-2 reveal-up">
          Interior Designer | Multimedia Creative | Kolkata
        </p>

        {/* Social Icons */}
        <div className="flex space-x-8 stagger-3 reveal-up">
          {[
            { icon: Facebook, href: "#", label: "Facebook" },
            { icon: Instagram, href: "#", label: "Instagram" },
            { icon: Linkedin, href: "#", label: "LinkedIn" },
            { icon: MessageCircle, href: "#", label: "WhatsApp" },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              className="group p-3 glass-gold rounded-full text-foreground hover:text-primary transition-all duration-300 clickable"
              aria-label={social.label}
            >
              <social.icon size={20} className="group-hover:scale-110 transition-transform" />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-primary/60 hover:text-primary transition-colors clickable scroll-indicator-bounce">
        <span className="text-[10px] uppercase tracking-[0.4em] mb-2 font-medium">Discover</span>
        <ChevronDown size={24} />
      </a>
    </section>
  )
}
