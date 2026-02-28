
"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ArrowUpRight } from "lucide-react"

export function Journal() {
  useScrollReveal()

  const articles = [
    { 
      id: "journal-1", 
      title: "The Art of Minimalist Living in Urban Kolkata", 
      date: "Oct 12, 2026",
      category: "Trends"
    },
    { 
      id: "journal-2", 
      title: "How Lighting Can Transform Your Workspace Mood", 
      date: "Sep 28, 2026",
      category: "Design Tips"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 reveal-up">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-black/40 mb-4 block">Insights</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-black tracking-tight">Journal & Musings</h2>
          </div>
          <button 
            suppressHydrationWarning
            className="text-black text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:opacity-50 transition-opacity"
          >
            View All Stories
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {articles.map((article, idx) => {
            const img = PlaceHolderImages.find(i => i.id === article.id)
            return (
              <div key={idx} className={`reveal-up stagger-${idx + 1} group cursor-pointer`}>
                <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden mb-6 card-shadow">
                  <Image
                    src={img?.imageUrl || ""}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    data-ai-hint={img?.imageHint}
                  />
                  <div className="absolute top-6 left-6 bg-black text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {article.category}
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-2 block">{article.date}</span>
                    <h3 className="text-2xl font-headline font-bold text-black group-hover:underline underline-offset-8 decoration-1 transition-all">
                      {article.title}
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
