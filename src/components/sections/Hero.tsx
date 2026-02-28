
"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ArrowDown, ArrowRight } from "lucide-react"

export function Hero() {
  useScrollReveal()
  const heroBg = PlaceHolderImages.find(img => img.id === 'hero-bg')
  const designerImg = PlaceHolderImages.find(img => img.id === 'designer-photo')
  const ctaBg = PlaceHolderImages.find(img => img.id === 'cta-bg')

  return (
    <section id="home" className="relative min-h-screen bg-black flex flex-col pt-24 pb-48 md:pb-64 lg:pb-80 overflow-visible">
      {/* Background Layer: Deep Atmosphere */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {heroBg?.imageUrl && (
          <Image
            src={heroBg.imageUrl}
            alt="Interior Atmosphere"
            fill
            className="object-cover opacity-30 grayscale"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      <div className="container relative z-10 px-6 md:px-8 mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Headline & Scope */}
          <div className="lg:col-span-6 reveal-up">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="w-12 h-px bg-white/30" />
              <span className="text-white/50 text-[10px] md:text-xs font-bold uppercase tracking-[0.4em]">Est. 2023</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white mb-8 leading-[0.9] tracking-tighter">
              Bespoke <br />Living <br /><span className="text-white/20">Aesthetics</span>
            </h1>

            <div className="max-w-md space-y-6 md:space-y-8">
              <p className="text-white/60 text-base md:text-lg leading-relaxed font-light italic">
                &quot;I believe a home should be a reflection of your journey. My work in Kolkata blends heritage with modern minimalism.&quot;
              </p>
              
              <div className="grid grid-cols-2 gap-4 md:gap-6 pt-2">
                <div className="space-y-3">
                  <h4 className="text-white text-[10px] md:text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" /> Scope
                  </h4>
                  <ul className="text-white/40 text-[9px] md:text-[10px] space-y-2 font-bold uppercase tracking-wider">
                    <li className="hover:text-white transition-colors cursor-default">Luxury Residential</li>
                    <li className="hover:text-white transition-colors cursor-default">High-End Penthouses</li>
                    <li className="hover:text-white transition-colors cursor-default">Boutique Commercial</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-white text-[10px] md:text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" /> Expertise
                  </h4>
                  <ul className="text-white/40 text-[9px] md:text-[10px] space-y-2 font-bold uppercase tracking-wider">
                    <li className="hover:text-white transition-colors cursor-default">3D Spatial Visualization</li>
                    <li className="hover:text-white transition-colors cursor-default">Material Sourcing</li>
                    <li className="hover:text-white transition-colors cursor-default">Bespoke Furniture</li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 md:gap-8 pt-6">
                <a href="#contact" className="bg-white text-black px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-xs md:text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/5 flex items-center gap-3 group">
                  Start Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#portfolio" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-widest">
                  View Works <ArrowDown size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Unique Designer Portrait Composition */}
          <div className="lg:col-span-6 relative mt-12 lg:mt-0">
            <div className="relative w-full aspect-[4/5] max-w-[450px] mx-auto reveal-up stagger-1">
              {/* Layered Decorative Elements */}
              <div className="absolute -inset-4 md:-inset-8 border border-white/5 rounded-[3rem] md:rounded-[4rem] rotate-6" />
              <div className="absolute inset-2 md:inset-4 border border-white/10 rounded-[2rem] md:rounded-[3rem] -rotate-3" />
              
              {/* Main Designer Image */}
              <div className="relative h-full w-full rounded-[2rem] md:rounded-[2.5rem] overflow-hidden rotate-2 transition-transform duration-700 hover:rotate-0 group">
                {designerImg?.imageUrl && (
                  <Image
                    src={designerImg.imageUrl}
                    alt="Mirza Zisan - Lead Designer"
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    data-ai-hint="professional designer portrait"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                
                {/* Text overlay on image */}
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
                  <span className="text-white/40 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] block mb-1 md:mb-2">Lead Interior Architect</span>
                  <h3 className="text-white text-2xl md:text-3xl font-bold tracking-tight">Mirza Zisan</h3>
                </div>
              </div>

              {/* Unique Floating Identity Element */}
              <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 w-24 h-24 md:w-40 md:h-40 bg-white text-black rounded-[2rem] md:rounded-[3rem] flex flex-col items-center justify-center rotate-12 card-shadow z-20 group-hover:rotate-0 transition-transform duration-500">
                <span className="text-3xl md:text-5xl font-bold tracking-tighter leading-none mb-1">MZ</span>
                <span className="text-[6px] md:text-[8px] font-black uppercase tracking-[0.4em]">Designer</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Overlapping Bottom Section: Philosophy & Vision */}
      <div className="absolute bottom-0 left-0 w-full translate-y-1/2 z-20 px-4 md:px-6">
        <div className="container mx-auto">
          <div className="bg-white rounded-[2rem] md:rounded-[4rem] p-8 md:p-12 lg:p-16 card-shadow grid lg:grid-cols-12 gap-8 md:gap-12 items-center">
            
            {/* Left: Summary steps (Hidden on small screens) */}
            <div className="lg:col-span-3 lg:border-r border-black/5 lg:pr-8 hidden lg:block">
              <span className="text-xs uppercase tracking-widest text-black/40 font-bold block mb-8">Design Manifesto</span>
              <div className="space-y-6">
                {[
                  { step: "01", text: "Minimalist Roots" },
                  { step: "02", text: "Luxury Finishes" },
                  { step: "03", text: "Human-Centric" }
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
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-black/40 font-bold block mb-3 md:mb-4">The Vision</span>
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-6 leading-tight">Crafting Identity <br />Through Space.</h2>
              <p className="text-black/60 mb-6 md:mb-8 text-xs md:text-sm leading-relaxed">
                Design is more than choosing colors. It&apos;s about orchestrating atmosphere, lighting, and texture to create emotional resonance.
              </p>
              <button className="text-black font-bold text-xs md:text-sm border-b-2 border-black pb-1 hover:opacity-50 transition-all">
                Learn My Story
              </button>
            </div>

            {/* Right: Dark CTA Overlay */}
            <div className="lg:col-span-5 h-full">
              <div className="bg-black rounded-[2rem] md:rounded-[3rem] p-8 md:p-10 relative overflow-hidden h-full min-h-[200px] md:min-h-[250px] flex flex-col justify-center group">
                {ctaBg?.imageUrl && (
                  <Image
                    src={ctaBg.imageUrl}
                    alt="CTA background"
                    fill
                    className="object-cover opacity-20 pointer-events-none group-hover:scale-105 transition-transform duration-1000"
                    data-ai-hint="abstract interior"
                  />
                )}
                <div className="relative z-10">
                  <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-6 md:mb-8 leading-tight">
                    Ready to define <br />your new standard?
                  </h3>
                  <a href="#contact" className="bg-white text-black px-8 md:px-10 py-4 md:py-5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-white/90 active:scale-95 transition-all inline-block">
                    Free Consultation
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
