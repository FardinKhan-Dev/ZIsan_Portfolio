
"use client"

import { useState } from "react"
import { MapPin, Mail, Phone, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function Contact() {
  const { toast } = useToast()
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    type: "Residential",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Message Sent Successfully!",
      description: "Mirza will get back to you shortly.",
    })
    setFormState({ name: "", email: "", phone: "", type: "Residential", message: "" })
  }

  return (
    <section id="contact" className="py-20 bg-muted/10 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-up">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">Let&apos;s Connect</h2>
          <div className="w-24 h-0.5 bg-primary mx-auto mb-8" />
          <p className="text-muted-foreground max-w-xl mx-auto">Ready to transform your space? Get in touch and let&apos;s bring your vision to life.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="space-y-6 lg:col-span-1">
            {[
              { icon: MapPin, title: "Location", value: "Kolkata, West Bengal, India", color: "text-primary" },
              { icon: Mail, title: "Email", value: "hello@mirzazisan.com", color: "text-primary" },
              { icon: Phone, title: "Phone", value: "+91 98765 43210", color: "text-primary" },
            ].map((info, idx) => (
              <div key={idx} className="reveal-up stagger-1 glass-gold p-6 rounded-xl flex items-start space-x-4 border border-primary/5">
                <div className={`${info.color} p-3 glass rounded-lg`}>
                  <info.icon size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-1">{info.title}</h4>
                  <p className="text-foreground/80 font-medium text-sm">{info.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 reveal-up stagger-2">
            <div className="glass-gold p-8 md:p-10 rounded-2xl border border-primary/5">
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground ml-1">Full Name</label>
                  <input
                    suppressHydrationWarning
                    type="text"
                    required
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                    placeholder="Rahul Sharma"
                    className="w-full bg-background/50 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground ml-1">Email Address</label>
                  <input
                    suppressHydrationWarning
                    type="email"
                    required
                    value={formState.email}
                    onChange={e => setFormState({...formState, email: e.target.value})}
                    placeholder="email@example.com"
                    className="w-full bg-background/50 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground ml-1">Your Message</label>
                  <textarea
                    suppressHydrationWarning
                    required
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                    rows={4}
                    placeholder="Tell me about your dream space..."
                    className="w-full bg-background/50 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all resize-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <button
                    suppressHydrationWarning
                    type="submit"
                    className="w-full md:w-auto px-12 py-4 bg-black text-white font-bold uppercase tracking-widest rounded-lg flex items-center justify-center space-x-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/10"
                  >
                    <span>Send Message</span>
                    <Send size={18} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
