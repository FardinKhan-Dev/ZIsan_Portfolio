
"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { CheckCircle2 } from "lucide-react"

export function Process() {
  useScrollReveal()
  const processImg = PlaceHolderImages.find(img => img.id === 'process-1')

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
    <section id="process" className="py-20 bg-black text-white relative overflow-hidden">
      <div className="container px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal-up">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 mb-4 block">How we work</span>
            <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter leading-tight mb-12">
              A seamless journey from <br />concept to completion.
            </h2>
            
            <div className="space-y-12">
              {steps.map((step, idx) => (
                <div key={idx} className={`reveal-up stagger-${idx + 1} group`}>
                  <div className="flex gap-6">
                    <span className="text-3xl font-headline font-bold text-white/10 group-hover:text-white transition-colors duration-500">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
                        {step.title}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed max-w-sm">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-square rounded-[3rem] overflow-hidden reveal-up stagger-2 hidden lg:block">
            {processImg?.imageUrl && (
              <Image
                src={processImg.imageUrl}
                alt="Design Process"
                fill
                className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
                data-ai-hint="design sketches"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
