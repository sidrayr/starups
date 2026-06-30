"use client"

import { useEffect, useRef, useState } from "react"
import { AlertCircle, XCircle, AlertTriangle, ShieldAlert } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export function Problems() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useI18n()

  const icons = [AlertTriangle, ShieldAlert, XCircle, AlertCircle]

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
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: "radial-gradient(circle at 50% 50%, #1b263b 0%, #0d1b2a 100%)",
          }}
        />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="section-badge bg-red-500/10 text-red-400 border-red-500/20">
            {t.problems.title}
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mt-6 mb-8 leading-tight">
            {t.problems.title}
          </h2>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {(t.problems.points as string[]).map((point, index) => {
            const Icon = icons[index % icons.length]
            return (
              <div
                key={index}
                className={`group relative bg-card/30 rounded-[2rem] p-8
                border border-border/50 backdrop-blur-sm
                transition-all duration-700 hover:border-red-500/30 hover:bg-red-500/5 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center gap-6">
                  {/* Icon Container */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/20 group-hover:scale-110 group-hover:bg-red-500/20 transition-all duration-500">
                    <Icon className="w-7 h-7 text-red-400" />
                  </div>

                  {/* Text */}
                  <p className="text-foreground/80 text-lg font-bold leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {point}
                  </p>
                </div>

                {/* Subtle indicator */}
                <div className="absolute top-8 right-8 w-1.5 h-1.5 rounded-full bg-red-500/30 group-hover:bg-red-500 animate-pulse" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
