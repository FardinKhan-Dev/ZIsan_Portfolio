
"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ArrowRight } from "lucide-react"

export function Portfolio() {
  useScrollReveal()

  const projects = [
    { id: "project-1", title: "Modern Minimalist", desc: "Clean lines and open spaces for modern living.", tag: "Residential" },
    { id: "project-2", title: "Office Harmony", desc: "A workspace designed for focus and creativity.", tag: "Commercial" },
    { id: "project-3", title: "Velvet Suite", desc: "Luxury master bedroom with custom upholstery.", tag: "Residential" },
    { id: "project-4", title: "Azure Kitchen", desc: "Functional design meets bold color palettes.", tag: "Kitchen" },
    { id: "project-5", title: "The Roastery", desc: "Industrial chic cafe interior in the heart of Kolkata.", tag: "Cafe" },
  ]

  return (
    <section id="portfolio" className="pt-64 md:pt-80 lg:pt-96 pb-24 md:pb-32 bg-white relative z-10">
      <div className="container px-6 md:px-8 mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 md:gap-8">
          <div className="reveal-up">
            <h2 className="text-3xl md:text-5xl font-bold text-black tracking-tight mb-4">Designing Spaces Together</h2>
            <div className="bg-black/5 px-4 py-1.5 rounded-full inline-block">
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-black/60">Portfolio 2026</span>
            </div>
          </div>
          <button className="text-black font-bold flex items-center justify-center gap-2 hover:opacity-70 transition-opacity border border-black/10 px-6 py-2 rounded-full text-xs md:text-sm">
            All Projects <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
          {projects.map((p, idx) => {
            const img = PlaceHolderImages.find(i => i.id === p.id)
            return (
              <div key={p.id} className={`reveal-up stagger-${(idx % 3) + 1} group cursor-pointer`}>
                <div className="relative aspect-square rounded-[1.5rem] md:rounded-[2rem] overflow-hidden mb-4 md:mb-6 card-shadow">
                  <Image
                    src={img?.imageUrl || ""}
                    alt={p.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    data-ai-hint={img?.imageHint}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full">
                    <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-black">{p.tag}</span>
                  </div>
                </div>
                <h3 className="text-base md:text-lg font-bold text-black mb-2 group-hover:text-black/70 transition-colors">{p.title}</h3>
                <p className="text-black/40 text-[11px] md:text-xs leading-relaxed mb-4 line-clamp-2">
                  {p.desc}
                </p>
                <div className="flex items-center gap-2 text-black/20 group-hover:text-black transition-colors">
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-full border border-current flex items-center justify-center">
                    <ArrowRight size={12} />
                  </div>
                  <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Case Study</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
