
"use client"

import { GraduationCap, School, MapPin, Briefcase } from "lucide-react"

export function Journey() {
  const milestones = [
    {
      title: "Keshabpur High School",
      year: "The Beginning",
      desc: "Where it all began — built my foundation and curiosity for design.",
      icon: School,
    },
    {
      title: "AHT Multimedia",
      year: "Academic Mastery",
      desc: "Studied multimedia, learned digital design, 3D modeling & creative tools.",
      icon: GraduationCap,
    },
    {
      title: "Moved to Kolkata",
      year: "The Big Leap",
      desc: "Relocated to the City of Joy to pursue my passion in interior design.",
      icon: MapPin,
    },
    {
      title: "Interior Designs",
      year: "Professional Growth",
      desc: "Currently working as an Interior Designer, turning dreams into reality.",
      icon: Briefcase,
    },
  ]

  return (
    <section id="journey" className="py-24 bg-muted/20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 reveal-up">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">My Journey</h2>
          <div className="w-24 h-0.5 bg-primary mx-auto" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary to-primary/50 -translate-x-1/2" />

          {milestones.map((m, idx) => (
            <div key={idx} className={`relative mb-16 last:mb-0 flex flex-col md:flex-row items-center reveal-up stagger-${idx + 1}`}>
              {/* Point */}
              <div className="absolute left-4 md:left-1/2 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center -translate-x-1/2 z-10">
                <m.icon size={20} className="text-primary" />
              </div>

              {/* Content Card */}
              <div className={`ml-12 md:ml-0 w-full md:w-[45%] ${idx % 2 === 0 ? 'md:mr-auto text-left md:text-right' : 'md:ml-auto text-left'}`}>
                <div className="glass-gold p-8 rounded-2xl group hover:border-primary/60 transition-colors">
                  <span className="text-primary text-[10px] uppercase tracking-widest font-bold mb-2 block">{m.year}</span>
                  <h3 className="text-xl md:text-2xl font-headline font-bold mb-3">{m.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
