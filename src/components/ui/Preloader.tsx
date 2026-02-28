
"use client"

import { useEffect, useState } from "react"

export function Preloader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (!loading) return null

  return (
    <div className="fixed inset-0 z-[11000] bg-background flex flex-col items-center justify-center">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-2 border-primary/20 rounded-full" />
        <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-primary font-headline text-2xl font-bold italic">MZ</span>
        </div>
      </div>
      <p className="mt-8 text-primary tracking-[0.2em] font-light text-sm animate-pulse">DESIGNING SPACES...</p>
    </div>
  )
}
