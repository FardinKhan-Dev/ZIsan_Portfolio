
"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function About() {
  useScrollReveal()

  const stats = [
    { label: "Projects Completed", value: "50+" },
    { label: "Years Experience", value: "3+" },
    { label: "Happy Clients", value: "100+" },
    { label: "Kolkata Based", value: "City of Joy" },
  ]

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16 reveal-up">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">About Me</h2>
          <div className="w-24 h-0.5 bg-primary mx-auto mb-10" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal-up">
            <div className="glass-gold p-8 md:p-12 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-primary/10 transition-colors" />
              <p className="text-lg md:text-xl leading-relaxed font-light first-letter:text-5xl first-letter:font-headline first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                I&apos;m <span className="text-primary font-medium">Mirza Zisan</span>, a passionate Interior Designer based in Kolkata, originally from the serene town of Arambagh, West Bengal. With a background in Multimedia from AHT Multimedia, I bring a unique blend of digital creativity and spatial design to every project. I believe that great design is not just about aesthetics — it&apos;s about creating spaces that tell a story and feel like home.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <span className="px-4 py-1.5 glass rounded-full text-xs tracking-widest uppercase border-primary/20">Kolkata</span>
                <span className="px-4 py-1.5 glass rounded-full text-xs tracking-widest uppercase border-primary/20">AHT Alumni</span>
                <span className="px-4 py-1.5 glass rounded-full text-xs tracking-widest uppercase border-primary/20">3D Visualizer</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`reveal-up stagger-${idx + 1} glass-gold p-6 md:p-8 rounded-xl flex flex-col justify-center text-center hover:-translate-y-2 transition-transform duration-500 border-l-4 border-l-primary/40`}
              >
                <span className="text-3xl md:text-4xl font-headline font-bold text-primary mb-2">{stat.value}</span>
                <span className="text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground font-semibold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
