
"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ArrowDown } from "lucide-react"

export function Hero() {
  useScrollReveal()
  const heroBg = PlaceHolderImages.find(img => img.id === 'hero-bg')
  const projectImg = PlaceHolderImages.find(img => img.id === 'project-1')
  const ctaBg = PlaceHolderImages.find(img => img.id === 'cta-bg')

  return (
    <section id="home" className="relative min-h-screen bg-black flex flex-col pt-32 pb-60 lg:pb-80 overflow-hidden">
      {/* Background Layer: Deep Atmosphere */}
      <div className="absolute inset-0 z-0">
        {heroBg?.imageUrl && (
          <Image
            src={heroBg.imageUrl}
            alt="Interior Atmosphere"
            fill
            className="object-cover opacity-40 grayscale"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      <div className="container relative z-10 px-8 mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Headline & Scope */}
          <div className="lg:col-span-6 reveal-up">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="w-12 h-px bg-white/30" />
              <span className="text-white/50 text-xs font-bold uppercase tracking-[0.4em]">Est. 2023</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-bold text-white mb-10 leading-[0.85] tracking-tighter">
              Future <br />Spaces <br /><span className="text-white/20">Today</span>
            </h1>

            <div className="max-w-md space-y-8">
              <p className="text-white/60 text-lg leading-relaxed font-light italic">
                &quot;We don&apos;t just design rooms; we curate experiences that balance luxury with the raw soul of Kolkata.&quot;
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest">Scope</h4>
                  <ul className="text-white/40 text-[10px] space-y-1 font-bold uppercase tracking-wider">
                    <li>Residential Styling</li>
                    <li>Luxury Penthouse</li>
                    <li>Commercial HQ</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest">Expertise</h4>
                  <ul className="text-white/40 text-[10px] space-y-1 font-bold uppercase tracking-wider">
                    <li>3D Visualization</li>
                    <li>Bespoke Furniture</li>
                    <li>Site Management</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center gap-8 pt-6">
                <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/5">
                  Start Project
                </button>
                <a href="#portfolio" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                  Portfolio <ArrowDown size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Unique Image Composition */}
          <div className="lg:col-span-6 relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] reveal-up stagger-1">
              {/* Outer Glow / Frame */}
              <div className="absolute -inset-4 border border-white/10 rounded-[3rem] -rotate-3" />
              
              {/* Main Image in Unique Frame */}
              <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden rotate-2 transition-transform duration-700 hover:rotate-0">
                {projectImg?.imageUrl && (
                  <Image
                    src={projectImg.imageUrl}
                    alt="Interior Concept"
                    fill
                    className="object-cover"
                    data-ai-hint="luxury interior"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-10 left-10">
                  <span className="text-white text-xs font-bold uppercase tracking-widest block mb-2">Featured Work</span>
                  <h3 className="text-white text-2xl font-bold">The Azure Penthouse</h3>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 backdrop-blur-3xl rounded-3xl border border-white/10 flex items-center justify-center -rotate-12">
                <span className="text-white/20 text-5xl font-bold tracking-tighter">MZ</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Overlapping Bottom Section */}
      <div className="absolute bottom-0 left-0 w-full translate-y-1/2 z-20">
        <div className="container px-8 mx-auto">
          <div className="bg-white rounded-[4rem] p-12 md:p-16 card-shadow grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Summary */}
            <div className="lg:col-span-3 border-r border-black/5 pr-8 hidden md:block">
              <span className="text-xs uppercase tracking-widest text-black/40 font-bold block mb-8">Process Overview</span>
              <div className="space-y-6">
                {[
                  { step: "01", text: "Conceptualization" },
                  { step: "02", text: "Sourcing Art" },
                  { step: "03", text: "Final Styling" }
                ].map((item) => (
                  <div key={item.step} className="flex items-center gap-4">
                    <span className="text-black/20 text-xs font-bold">{item.step}</span>
                    <span className="text-black font-bold text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle: Philosophy */}
            <div className="lg:col-span-4">
              <span className="text-xs uppercase tracking-widest text-black/40 font-bold block mb-4">Philosophy</span>
              <h2 className="text-3xl font-bold text-black mb-6 leading-tight">Functional Elegance for Modern Kolkata.</h2>
              <p className="text-black/60 mb-8 text-sm leading-relaxed">
                Every space should be as functional as it is beautiful. We blend modern minimalism with the rich heritage of West Bengal to create unique identities.
              </p>
              <button className="text-black font-bold text-sm border-b-2 border-black pb-1 hover:opacity-50 transition-all">
                The Design Ethos
              </button>
            </div>

            {/* Right: Dark CTA */}
            <div className="lg:col-span-5 h-full">
              <div className="bg-black rounded-[3.5rem] p-12 relative overflow-hidden h-full min-h-[300px] flex flex-col justify-center">
                {ctaBg?.imageUrl && (
                  <Image
                    src={ctaBg.imageUrl}
                    alt="CTA background"
                    fill
                    className="object-cover opacity-20 pointer-events-none"
                    data-ai-hint="abstract interior"
                  />
                )}
                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-tight">
                    Transform your <br />living experience.
                  </h3>
                  <button className="bg-white text-black px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/90 active:scale-95 transition-all">
                    Book a Consult
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
