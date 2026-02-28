"use client"

import { useEffect, useState } from "react"
import { Quote, Star } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    text: "Mirza's attention to detail is unmatched. He transformed our apartment into a modern sanctuary while maintaining comfort. Truly a master of his craft.",
    name: "Sanjay Kumar",
    role: "Home Owner",
    stars: 5,
  },
  {
    text: "Working with him on our café project was a breeze. He understood our brand vibe instantly and translated it into a stunning physical space.",
    name: "Anita Roy",
    role: "Café Entrepreneur",
    stars: 5,
  },
  {
    text: "The 3D visualizations he provided were so realistic, we knew exactly what we were getting. The end result was even better than expected!",
    name: "Vikram Chatterjee",
    role: "Business Consultant",
    stars: 5,
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-up">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">What Clients Say</h2>
          <div className="w-24 h-0.5 bg-primary mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto relative h-[400px] md:h-[300px]">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={cn(
                "absolute inset-0 transition-all duration-1000 flex flex-col items-center text-center",
                idx === active ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20 pointer-events-none"
              )}
            >
              <Quote className="text-primary/20 w-16 h-16 mb-6" />
              <p className="text-xl md:text-2xl font-headline italic mb-8 leading-relaxed text-foreground/90">
                &quot;{t.text}&quot;
              </p>
              <div className="flex space-x-1 mb-4">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              <h4 className="text-primary font-bold tracking-widest uppercase text-sm">{t.name}</h4>
              <span className="text-muted-foreground text-xs">{t.role}</span>
            </div>
          ))}

          {/* Dot Nav */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex space-x-3">
            {testimonials.map((_, idx) => (
              <button
                suppressHydrationWarning
                key={idx}
                onClick={() => setActive(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 clickable",
                  idx === active ? "bg-primary w-8" : "bg-primary/20",
                  "w-2" // Base width for non-active
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}