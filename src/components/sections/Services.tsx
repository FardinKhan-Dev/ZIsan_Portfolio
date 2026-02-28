
"use client"

import { Home, Building2, Box, Monitor } from "lucide-react"

export function Services() {
  const services = [
    {
      title: "Residential Interior Design",
      desc: "Creating beautiful, functional living spaces tailored to your lifestyle.",
      icon: Home,
    },
    {
      title: "Commercial Design",
      desc: "Designing inspiring workspaces, cafés, and retail environments.",
      icon: Building2,
    },
    {
      title: "Space Planning & 3D Visualization",
      desc: "Bringing your vision to life with detailed 3D renders and layouts.",
      icon: Box,
    },
    {
      title: "Multimedia & Branding",
      desc: "Crafting digital identities with my multimedia expertise.",
      icon: Monitor,
    },
  ]

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-up">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">What I Do</h2>
          <div className="w-24 h-0.5 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`reveal-up stagger-${idx + 1} glass-gold p-10 rounded-2xl flex flex-col items-center text-center border-t-2 border-t-primary/20 group hover:bg-primary/5 transition-all duration-500`}
            >
              <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={32} />
              </div>
              <h3 className="text-xl font-headline font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
