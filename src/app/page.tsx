
import { Navbar } from "@/components/sections/Navbar"
import { Hero } from "@/components/sections/Hero"
import { Portfolio } from "@/components/sections/Portfolio"
import { Process } from "@/components/sections/Process"
import { Journal } from "@/components/sections/Journal"
import { Contact } from "@/components/sections/Contact"
import { Footer } from "@/components/sections/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Portfolio />
      <Process />
      <Journal />
      <Contact />
      <Footer />
    </main>
  )
}
