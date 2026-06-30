"use client"

import { useEffect, useRef, useState } from "react"
import { useI18n } from "@/lib/i18n"
import { Target, ShieldCheck, Zap, MousePointer2, Headphones } from "lucide-react"

export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useI18n()

  const icons = [Target, ShieldCheck, Zap, MousePointer2, Headphones]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const features = Array.isArray(t.whyUs.features) ? t.whyUs.features : []

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 sm:py-40 px-4 overflow-hidden bg-background"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: "radial-gradient(circle at 50% 50%, #1b263b 0%, #0d1b2a 100%)",
          }}
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Left */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <span className="section-badge">
              Our Identity
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black elegant-gradient-text mb-8">
              {t.whyUs.title}
            </h2>
            <p className="text-foreground/70 text-lg md:text-xl leading-relaxed mb-12 font-medium">
              {t.whyUs.desc}
            </p>

            {/* Featured Image or Visual */}
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-border/50 shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                alt="Workspace" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-2xl animate-pulse">
                  <ShieldCheck className="w-10 h-10 text-background" />
                </div>
              </div>
            </div>
          </div>

          {/* Features Right */}
          <div className="space-y-6">
            {features.map((feature: any, index: number) => {
              const Icon = icons[index % icons.length]
              return (
                <div
                  key={index}
                  className={`group bg-card/40 rounded-[2rem] p-8 border border-border/50 backdrop-blur-md transition-all duration-700 hover:border-primary/50 hover:bg-card/60 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary group-hover:rotate-6 transition-all duration-500">
                      <Icon className="w-7 h-7 text-primary group-hover:text-background transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-foreground mb-2 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-foreground/60 text-sm leading-relaxed group-hover:text-foreground/80 transition-colors">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
