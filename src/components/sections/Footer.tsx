
"use client"

import { ChevronUp } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-primary/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-8 md:space-y-0">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-headline italic font-bold text-primary mb-2">Mirza Zisan</h2>
            <p className="text-muted-foreground tracking-[0.2em] text-[10px] uppercase">Interior Designer & Multimedia Artist</p>
          </div>

          <div className="flex space-x-8 text-xs uppercase tracking-widest font-medium">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-10" />

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-muted-foreground space-y-4 md:space-y-0">
          <p>&copy; 2026 Mirza Zisan. All Rights Reserved.</p>
          <p className="flex items-center">
            Designed with <span className="text-accent mx-1 text-xs">❤️</span> from Kolkata
          </p>
        </div>
      </div>

      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 glass-gold rounded-full flex items-center justify-center text-primary z-40 hover:scale-110 active:scale-90 transition-all shadow-xl clickable"
        aria-label="Back to top"
      >
        <ChevronUp size={24} />
      </button>
    </footer>
  )
}
