"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

export function Solution() {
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
      className="relative py-24 sm:py-32 px-4 overflow-hidden bg-background"
    >
      {/* Background decoration - Lighter/Positive Glow */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: "radial-gradient(circle at 50% 50%, #1b263b 0%, #0d1b2a 100%)",
          }}
        />
      </div>
      
      {/* Dynamic glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <div
          className={`bg-card/40 rounded-[3rem] p-12 md:p-20 border border-primary/20 backdrop-blur-xl shadow-2xl transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="text-center max-w-3xl mx-auto space-y-8">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 mb-4 animate-bounce-slow">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>

            {/* Content */}
            <h2 className="text-4xl md:text-6xl font-black text-foreground leading-tight">
              {t.solution.title}
            </h2>
            
            <p className="text-xl md:text-2xl text-foreground/70 leading-relaxed font-medium">
              {t.solution.desc}
            </p>

            {/* CTA */}
            <div className="pt-8">
              <a href="#contact">
                <Button
                  size="lg"
                  className="btn-primary group text-xl px-12 py-8 rounded-2xl shadow-2xl shadow-primary/20"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    {t.solution.button}
                    {lang === "AR" ? (
                      <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform duration-300" />
                    ) : (
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                    )}
                  </span>
                </Button>
              </a>
            </div>
          </div>
          
          {/* Subtle decorative elements inside the card */}
          <div className="absolute top-10 left-10 w-2 h-2 rounded-full bg-primary/20" />
          <div className="absolute bottom-10 right-10 w-2 h-2 rounded-full bg-primary/20" />
        </div>
      </div>
    </section>
  )
}
