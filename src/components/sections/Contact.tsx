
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
    // Simulated submission
    toast({
      title: "Message Sent Successfully!",
      description: "Mirza will get back to you shortly.",
    })
    setFormState({ name: "", email: "", phone: "", type: "Residential", message: "" })
  }

  return (
    <section id="contact" className="py-24 bg-muted/10 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-up">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">Let&apos;s Create Something Beautiful</h2>
          <div className="w-24 h-0.5 bg-primary mx-auto mb-8" />
          <p className="text-muted-foreground max-w-xl mx-auto">Ready to transform your space? Get in touch and let&apos;s bring your vision to life.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-6 lg:col-span-1">
            {[
              { icon: MapPin, title: "Location", value: "Kolkata, West Bengal, India", color: "text-primary" },
              { icon: Mail, title: "Email", value: "contact@mirzazisan.com", color: "text-primary" },
              { icon: Phone, title: "Phone", value: "+91 98765 43210", color: "text-primary" },
            ].map((info, idx) => (
              <div key={idx} className="reveal-up stagger-1 glass-gold p-8 rounded-xl flex items-start space-x-4">
                <div className={`${info.color} p-3 glass rounded-lg`}>
                  <info.icon size={24} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-primary mb-1">{info.title}</h4>
                  <p className="text-foreground/80 font-medium">{info.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2 reveal-up stagger-2">
            <div className="glass-gold p-8 md:p-12 rounded-2xl">
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-background/50 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground ml-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={e => setFormState({...formState, email: e.target.value})}
                    placeholder="email@example.com"
                    className="w-full bg-background/50 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground ml-1">Phone Number</label>
                  <input
                    type="tel"
                    value={formState.phone}
                    onChange={e => setFormState({...formState, phone: e.target.value})}
                    placeholder="+91 00000 00000"
                    className="w-full bg-background/50 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground ml-1">Project Type</label>
                  <select
                    value={formState.type}
                    onChange={e => setFormState({...formState, type: e.target.value})}
                    className="w-full bg-background/50 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-foreground/80"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Consultation">Consultation</option>
                    <option value="Concept">Concept Work</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground ml-1">Your Message</label>
                  <textarea
                    required
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                    rows={5}
                    placeholder="Tell me about your dream space..."
                    className="w-full bg-background/50 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all resize-none placeholder:text-muted-foreground/30"
                  />
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold uppercase tracking-widest rounded-lg flex items-center justify-center space-x-3 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-primary/20 clickable"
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
