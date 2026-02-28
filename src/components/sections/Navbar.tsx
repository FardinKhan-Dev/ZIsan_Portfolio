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
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 py-6",
        isScrolled ? "bg-white/80 backdrop-blur-md py-4 border-b border-black/5" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-black font-bold text-lg">M</span>
          </div>
          <a href="#home" className={cn("text-xl font-bold tracking-tight", isScrolled ? "text-black" : "text-white")}>
            Mirza Zisan
          </a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium hover:opacity-70 transition-opacity",
                isScrolled ? "text-black/60" : "text-white/80"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className={cn(
              "px-6 py-2 rounded-full text-sm font-semibold transition-all",
              isScrolled ? "bg-black text-white" : "bg-white text-black hover:bg-white/90"
            )}
          >
            Contact
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn("md:hidden", isScrolled ? "text-black" : "text-white")}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 md:hidden",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-2xl font-bold text-black"
            onClick={() => setMobileMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a 
          href="#contact" 
          className="bg-black text-white px-8 py-3 rounded-full text-lg font-bold"
          onClick={() => setMobileMenuOpen(false)}
        >
          Get in touch
        </a>
      </div>
    </nav>
  )
}