"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 py-4 md:py-6",
        isScrolled ? "bg-white/80 backdrop-blur-md py-3 md:py-4 border-b border-black/5" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 md:w-8 md:h-8 bg-white rounded-lg flex items-center justify-center border border-black/5 shadow-sm">
            <span className="text-black font-bold text-base md:text-lg leading-none">M</span>
          </div>
          <a href="#home" className={cn("text-lg md:text-xl font-bold tracking-tight", isScrolled ? "text-black" : "text-white")}>
            Mirza Zisan
          </a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-xs lg:text-sm font-medium hover:opacity-70 transition-opacity",
                isScrolled ? "text-black/60" : "text-white/80"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className={cn(
              "px-5 lg:px-6 py-2 rounded-full text-xs lg:text-sm font-semibold transition-all",
              isScrolled ? "bg-black text-white" : "bg-white text-black hover:bg-white/90"
            )}
          >
            Contact
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          suppressHydrationWarning
          className={cn("md:hidden p-2 rounded-lg transition-colors", isScrolled ? "text-black hover:bg-black/5" : "text-white hover:bg-white/10")}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-white z-[60] flex flex-col items-center justify-center space-y-8 transition-all duration-500 md:hidden",
          mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        )}
      >
        <button 
          suppressHydrationWarning
          className="absolute top-6 right-6 p-2 text-black"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-3xl font-bold text-black hover:text-black/50 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a 
          href="#contact" 
          className="bg-black text-white px-10 py-4 rounded-full text-lg font-bold shadow-xl active:scale-95 transition-transform"
          onClick={() => setMobileMenuOpen(false)}
        >
          Get in touch
        </a>
      </div>
    </nav>
  )
}