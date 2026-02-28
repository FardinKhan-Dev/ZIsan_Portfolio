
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
              Bespoke <br />Living <br /><span className="text-white/20">Aesthetics</span>
            </h1>

            <div className="max-w-md space-y-8">
              <p className="text-white/60 text-lg leading-relaxed font-light italic">
                &quot;I believe a home should be a reflection of your journey. My work in Kolkata blends heritage with modern minimalism.&quot;
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="space-y-4">
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white/20" /> Scope
                  </h4>
                  <ul className="text-white/40 text-[10px] space-y-2 font-bold uppercase tracking-wider">
                    <li className="hover:text-white transition-colors cursor-default">Luxury Residential</li>
                    <li className="hover:text-white transition-colors cursor-default">High-End Penthouses</li>
                    <li className="hover:text-white transition-colors cursor-default">Boutique Commercial</li>
                    <li className="hover:text-white transition-colors cursor-default">Artistic Restoration</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white/20" /> Expertise
                  </h4>
                  <ul className="text-white/40 text-[10px] space-y-2 font-bold uppercase tracking-wider">
                    <li className="hover:text-white transition-colors cursor-default">3D Spatial Visualization</li>
                    <li className="hover:text-white transition-colors cursor-default">Material Sourcing</li>
                    <li className="hover:text-white transition-colors cursor-default">Bespoke Furniture Design</li>
                    <li className="hover:text-white transition-colors cursor-default">Project Orchestration</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center gap-8 pt-10">
                <a href="#contact" className="bg-white text-black px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/5 flex items-center gap-3 group">
                  Start Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#portfolio" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                  View Works <ArrowDown size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Unique Designer Portrait Composition */}
          <div className="lg:col-span-6 relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] reveal-up stagger-1">
              {/* Layered Decorative Elements */}
              <div className="absolute -inset-8 border border-white/5 rounded-[4rem] rotate-6" />
              <div className="absolute inset-4 border border-white/10 rounded-[3rem] -rotate-3" />
              
              {/* Main Designer Image */}
              <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden rotate-2 transition-transform duration-700 hover:rotate-0 group">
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
                <div className="absolute bottom-10 left-10">
                  <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] block mb-2">Lead Interior Architect</span>
                  <h3 className="text-white text-3xl font-bold tracking-tight">Mirza Zisan</h3>
                </div>
              </div>

              {/* Unique Floating Identity Element */}
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-white text-black rounded-[3rem] flex flex-col items-center justify-center rotate-12 card-shadow z-20 group-hover:rotate-0 transition-transform duration-500">
                <span className="text-5xl font-bold tracking-tighter leading-none mb-1">MZ</span>
                <span className="text-[8px] font-black uppercase tracking-[0.4em]">Designer</span>
              </div>
              
              {/* Small floating detail box */}
              <div className="absolute bottom-10 -right-12 bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl -rotate-6 hidden xl:block">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="text-white font-bold text-xs italic">3+</span>
                  </div>
                  <div>
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">Years of</p>
                    <p className="text-white/40 text-[8px] font-bold uppercase tracking-widest">Curating Style</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Overlapping Bottom Section: Philosophy & Vision */}
      <div className="absolute bottom-0 left-0 w-full translate-y-1/2 z-20">
        <div className="container px-8 mx-auto">
          <div className="bg-white rounded-[4rem] p-12 md:p-16 card-shadow grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Summary steps */}
            <div className="lg:col-span-3 border-r border-black/5 pr-8 hidden md:block">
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
              <span className="text-xs uppercase tracking-widest text-black/40 font-bold block mb-4">The Vision</span>
              <h2 className="text-3xl font-bold text-black mb-6 leading-tight">Crafting Identity <br />Through Space.</h2>
              <p className="text-black/60 mb-8 text-sm leading-relaxed">
                Design is more than choosing colors. It&apos;s about orchestrating atmosphere, lighting, and texture to create an emotional resonance within a room.
              </p>
              <button className="text-black font-bold text-sm border-b-2 border-black pb-1 hover:opacity-50 transition-all">
                Learn My Story
              </button>
            </div>

            {/* Right: Dark CTA Overlay */}
            <div className="lg:col-span-5 h-full">
              <div className="bg-black rounded-[3.5rem] p-12 relative overflow-hidden h-full min-h-[300px] flex flex-col justify-center group">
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
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-tight">
                    Ready to define <br />your new standard?
                  </h3>
                  <a href="#contact" className="bg-white text-black px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/90 active:scale-95 transition-all inline-block">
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
