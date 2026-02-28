
"use client"

import { Facebook, Instagram, Linkedin, ArrowUpRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white pt-32 pb-12">
      <div className="container px-8 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-24">
          
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Mirza Zisan</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-[200px]">
              Crafting premium interiors that tell your story.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/40">Services</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-white/60 transition-colors">Residential</a></li>
              <li><a href="#" className="hover:text-white/60 transition-colors">Commercial</a></li>
              <li><a href="#" className="hover:text-white/60 transition-colors">Consulting</a></li>
              <li><a href="#" className="hover:text-white/60 transition-colors">Visualization</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/40">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-white/60 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white/60 transition-colors">Projects</a></li>
              <li><a href="#" className="hover:text-white/60 transition-colors">Journal</a></li>
              <li><a href="#" className="hover:text-white/60 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/40">Let&apos;s Connect</h4>
            <div className="flex items-center gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Facebook size={18} />
              </a>
            </div>
            <a href="mailto:hello@mirzazisan.com" className="group text-lg sm:text-2xl font-bold flex items-center gap-2 hover:opacity-70 transition-opacity break-all">
              <span className="truncate">hello@mirzazisan.com</span>
              <ArrowUpRight size={20} className="flex-shrink-0 text-white/20 group-hover:text-white transition-colors" />
            </a>
          </div>

        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-[10px] md:text-xs font-bold uppercase tracking-widest text-center md:text-left">
            &copy; 2026 Mirza Zisan. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-white/20 text-[10px] md:text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
