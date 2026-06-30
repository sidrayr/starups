"use client"

import { useEffect, useRef, useState } from "react"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft, Rocket } from "lucide-react"

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t, lang } = useI18n()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 overflow-hidden"
    >
      {/* Background with deep dark gradient and glow */}
      <div className="absolute inset-0 bg-[#0d1b2a]" />
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      
      {/* Animated accent lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto max-w-5xl relative z-10 text-center">
        <div
          className={`space-y-10 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 border border-primary/20 shadow-2xl animate-bounce-slow">
            <Rocket className="w-12 h-12 text-primary" />
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-black text-foreground leading-tight">
            {t.finalCta.title}
          </h2>

          {/* Description */}
          <p className="text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto leading-relaxed font-medium">
            {t.finalCta.desc}
          </p>

          {/* Button */}
          <div className="pt-6">
            <a href="#contact">
              <Button
                size="lg"
                className="btn-primary group text-xl px-14 py-9 rounded-2xl shadow-3xl shadow-primary/30"
              >
                <span className="relative z-10 flex items-center gap-4">
                  {t.finalCta.button}
                  {lang === "AR" ? (
                    <ArrowLeft className="w-7 h-7 group-hover:-translate-x-2 transition-transform duration-300" />
                  ) : (
                    <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform duration-300" />
                  )}
                </span>
              </Button>
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative dots */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 grid grid-cols-2 gap-4 opacity-20 hidden lg:grid">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />
        ))}
      </div>
      <div className="absolute right-10 top-1/2 -translate-y-1/2 grid grid-cols-2 gap-4 opacity-20 hidden lg:grid">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />
        ))}
      </div>
    </section>
  )
}
