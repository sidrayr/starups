"use client"

import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { SplineScene } from "@/components/ui/splite"
import { Spotlight } from "@/components/ui/spotlight"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const { t, lang } = useI18n()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0d1b2a 0%, #1b263b 40%, #415a77 100%)",
      }}
    >
      {/* ── Spotlight Effect ── */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20 opacity-30"
        fill="#778da9"
      />

      {/* ── Main Content Area (Full Width, No Card) ── */}
      <div className={`relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left content: Text and CTAs */}
          <div className="flex-1 flex flex-col justify-center space-y-10 py-10 lg:py-20 text-start">
            
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">{t.hero.badge}</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-tight tracking-tighter text-foreground">
                <span className="block">{t.hero.title1}</span>
                <span className="block elegant-gradient-text">{t.hero.title2}</span>
              </h1>
            </div>

            {/* Subtext */}
            <p className="max-w-xl text-xl sm:text-2xl leading-relaxed font-medium text-foreground/70 text-pretty">
              {t.hero.desc}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-6 pt-6 w-full sm:w-auto">
              <a href="#services" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="btn-primary group text-xl px-12 py-8 rounded-2xl w-full sm:w-auto shadow-2xl shadow-primary/20"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    {t.hero.start}
                    {lang === "AR" ? (
                      <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform duration-300" />
                    ) : (
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                    )}
                  </span>
                </Button>
              </a>

              <a href="#contact" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="group text-xl px-12 py-8 rounded-2xl w-full sm:w-auto
                    bg-white/5 border-border/50 hover:bg-white/10 hover:border-primary/50 text-foreground transition-all duration-300 backdrop-blur-sm"
                >
                  <MessageCircle className={`w-6 h-6 ${lang === "AR" ? "ml-3" : "mr-3"} text-primary group-hover:scale-110 transition-transform`} />
                  {t.hero.view}
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-12 pt-12 border-t border-border/20">
              {[
                { value: "+150", label: t.hero.stats.completed },
                { value: "+50",  label: t.hero.stats.happy },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <div className="text-4xl font-black text-foreground">{stat.value}</div>
                  <div className="text-[11px] font-black uppercase tracking-widest text-primary/60 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content: The 3D Scene (Seamlessly Integrated) */}
          <div className="flex-1 w-full h-[500px] lg:h-[750px] relative">
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Subtle Background Glows (No hard edges) */}
      <div className="absolute top-[20%] right-[5%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -z-10 animate-pulse" />
      <div className="absolute bottom-[20%] left-[5%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[150px] -z-10 animate-pulse delay-700" />
    </section>
  )
}
