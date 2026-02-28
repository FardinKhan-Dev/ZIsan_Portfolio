
"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function Hero() {
  useScrollReveal()
  const heroBg = PlaceHolderImages.find(img => img.id === 'hero-bg')
  const ctaBg = PlaceHolderImages.find(img => img.id === 'cta-bg')

  return (
    <section id="home" className="relative min-h-[90vh] bg-black flex flex-col pt-32 pb-60 overflow-hidden">
      {/* Background Image */}
      <div className="absolute top-0 right-0 w-full h-full lg:w-[60%] z-0">
        {heroBg?.imageUrl && (
          <Image
            src={heroBg.imageUrl}
            alt="Professional Interior Design"
            fill
            className="object-cover opacity-60 grayscale lg:grayscale-0"
            priority
            data-ai-hint="professional interior"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent hidden lg:block" />
        <div className="absolute inset-0 bg-black/70 lg:hidden" />
      </div>

      <div className="container relative z-10 px-8">
        <div className="max-w-2xl reveal-up">
          <h1 className="text-6xl md:text-9xl font-bold text-white mb-8 leading-[0.85] tracking-tighter">
            Future <br />Spaces <br />Today
          </h1>
          <p className="text-white/50 text-lg mb-12 max-w-sm leading-relaxed">
            Crafting high-end residential and commercial interiors in Kolkata with a focus on minimalism and functionality.
          </p>
          <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform">
            View Projects
          </button>
        </div>
      </div>

      {/* Overlapping White Section */}
      <div className="absolute bottom-0 left-0 w-full translate-y-1/2 z-20">
        <div className="container px-8">
          <div className="bg-white rounded-[3.5rem] p-12 md:p-16 card-shadow grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: List */}
            <div className="lg:col-span-3 border-r border-black/5 pr-8 hidden md:block">
              <span className="text-xs uppercase tracking-widest text-black/40 font-bold block mb-8">Expertise</span>
              <ul className="space-y-5">
                {['Space Planning', '3D Visualization', 'Luxury Decor', 'Furniture Design', 'Commercial UI'].map((item) => (
                  <li key={item} className="text-black font-bold flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-black rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Middle: Feature */}
            <div className="lg:col-span-4">
              <span className="text-xs uppercase tracking-widest text-black/40 font-bold block mb-4">Latest Achievement</span>
              <h2 className="text-3xl font-bold text-black mb-6 leading-tight">National Design Award 2026 Winner</h2>
              <p className="text-black/60 mb-8 text-sm leading-relaxed">
                Recognized for our innovative approach to small urban spaces without compromising on luxury or comfort.
              </p>
              <button className="text-black font-bold text-sm border-b-2 border-black pb-1 hover:opacity-50 transition-all">
                Read the story
              </button>
            </div>

            {/* Right: Dark CTA */}
            <div className="lg:col-span-5 h-full">
              <div className="bg-black rounded-[3rem] p-12 relative overflow-hidden h-full min-h-[300px] flex flex-col justify-center">
                {ctaBg?.imageUrl && (
                  <Image
                    src={ctaBg.imageUrl}
                    alt="CTA background"
                    fill
                    className="object-cover opacity-20 pointer-events-none"
                    data-ai-hint="architecture cta"
                  />
                )}
                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-tight">
                    Ready to build <br />your dream?
                  </h3>
                  <button className="bg-white text-black px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/90 transition-all">
                    Get in touch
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
