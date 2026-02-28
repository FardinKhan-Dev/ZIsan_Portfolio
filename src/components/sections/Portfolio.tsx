
"use client"

import { useState } from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { cn } from "@/lib/utils"

const categories = ["All", "Residential", "Commercial", "Concept"]

export function Portfolio() {
  const [filter, setFilter] = useState("All")

  const projects = [
    { id: "project-1", name: "Modern Living Room", cat: "Residential", size: "col-span-1 row-span-1" },
    { id: "project-2", name: "Minimalist Bedroom", cat: "Residential", size: "col-span-1 row-span-2" },
    { id: "project-3", name: "Café Interior", cat: "Commercial", size: "col-span-1 row-span-1" },
    { id: "project-4", name: "Office Space Redesign", cat: "Commercial", size: "col-span-2 row-span-1" },
    { id: "project-5", name: "Luxury Kitchen", cat: "Residential", size: "col-span-1 row-span-2" },
    { id: "project-6", name: "Penthouse Concept", cat: "Concept", size: "col-span-1 row-span-1" },
  ]

  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.cat === filter)

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 reveal-up">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">My Work</h2>
          <div className="w-24 h-0.5 bg-primary mx-auto mb-12" />
          
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-8 py-2 rounded-full text-xs tracking-widest uppercase transition-all duration-300 border clickable",
                  filter === cat ? "bg-primary text-primary-foreground border-primary" : "border-primary/20 hover:border-primary text-muted-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {filteredProjects.map((p, idx) => {
            const img = PlaceHolderImages.find(img => img.id === p.id)
            return (
              <div
                key={p.id}
                className={cn(
                  "reveal-up group relative overflow-hidden rounded-2xl clickable",
                  p.size
                )}
              >
                <Image
                  src={img?.imageUrl || ""}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-primary text-[10px] uppercase tracking-[0.3em] mb-2">{p.cat}</span>
                  <h3 className="text-xl font-headline font-bold text-center px-4">{p.name}</h3>
                  <div className="mt-4 w-10 h-0.5 bg-primary" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
