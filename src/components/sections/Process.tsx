
"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { CheckCircle2 } from "lucide-react"

export function Process() {
  useScrollReveal()

  const steps = [
    {
      number: "01",
      title: "Discovery & Concept",
      desc: "We start by understanding your lifestyle, preferences, and the unique potential of your space."
    },
    {
      number: "02",
      title: "Design & Visualization",
      desc: "Detailed 3D renders and material boards bring the vision to life before any construction begins."
    },
    {
      number: "03",
      title: "Execution & Styling",
      desc: "Precision management of contractors and artisans, followed by final styling for a move-in ready home."
    }
  ]

  return (
    <section id="process" className="py-20 bg-black text-white">
      <div className="container px-8">
        <div className="max-w-4xl mb-16 reveal-up">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 mb-4 block">How we work</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter leading-tight">
            A seamless journey from <br />concept to completion.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className={`reveal-up stagger-${idx + 1} group`}>
              <div className="text-6xl font-headline font-bold text-white/10 mb-6 group-hover:text-white/20 transition-colors duration-500">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                <CheckCircle2 size={20} className="text-white/40" />
                {step.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
