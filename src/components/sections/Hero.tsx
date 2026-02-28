"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function Hero() {
  useScrollReveal()
  const heroBg = PlaceHolderImages.find(img => img.id === 'hero-bg')

  return (
    <section id="home" className="relative min-h-[90vh] bg-black flex flex-col pt-32 pb-60">
      {/* Background Image */}
      <div className="absolute top-0 right-0 w-full h-full lg:w-[60%] z-0">
        <Image
          src={heroBg?.imageUrl || ""}
          alt="Professional Interior Design"
          fill
          className="object-cover opacity-70 grayscale lg:grayscale-0"
          priority
          data-ai-hint="professional interior"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent hidden lg:block" />
        <div className="absolute inset-0 bg-black/60 lg:hidden" />
      </div>

      <div className="container relative z-10 px-8">
        <div className="max-w-2xl reveal-up">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-[0.9] tracking-tighter">
            Modern <br />Interior <br />Spaces
          </h1>
          <button className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all">
            See our works
          </button>
        </div>
      </div>

      {/* Overlapping White Section */}
      <div className="absolute bottom-0 left-0 w-full translate-y-1/2 z-20">
        <div className="container px-8">
          <div className="bg-white rounded-[3rem] p-12 md:p-16 card-shadow grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: List */}
            <div className="lg:col-span-3 border-r border-black/5 pr-8 hidden md:block">
              <span className="text-xs uppercase tracking-widest text-black/40 font-bold block mb-6">Services</span>
              <ul className="space-y-4">
                {['Space Planning', '3D Visualization', 'Color Consulting', 'Furniture Selection', 'Commercial Design', 'Project Management'].map((item) => (
                  <li key={item} className="text-black/80 font-medium flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-black/20 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Middle: Feature */}
            <div className="lg:col-span-4">
              <span className="text-xs uppercase tracking-widest text-black/40 font-bold block mb-2">Featured</span>
              <h2 className="text-3xl font-bold text-black mb-4">Luxury Home Redesign</h2>
              <p className="text-black/60 mb-8 text-sm leading-relaxed">
                Transforming residential properties into bespoke living experiences that blend functionality with high-end aesthetics.
              </p>
              <button className="bg-black text-white px-8 py-3 rounded-full text-sm font-bold hover:opacity-90 transition-all">
                Learn more
              </button>
            </div>

            {/* Right: Dark CTA */}
            <div className="lg:col-span-5">
              <div className="bg-black rounded-[2.5rem] p-10 relative overflow-hidden h-full min-h-[250px] flex flex-col justify-center">
                <Image
                  src="https://picsum.photos/seed/dark-cta/600/400"
                  alt="CTA background"
                  fill
                  className="object-cover opacity-20 pointer-events-none"
                />
                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-tight">
                    Let&apos;s build your <br />dream space together!
                  </h3>
                  <button className="bg-white text-black px-8 py-3 rounded-full text-sm font-bold hover:bg-white/90 transition-all">
                    Start a project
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