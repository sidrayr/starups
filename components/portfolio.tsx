"use client"

import { useEffect, useRef, useState } from "react"
import { useI18n } from "@/lib/i18n"
import { CardGrid, FeatureCard } from "@/components/ui/cards"
import { ShoppingCart, Building2, Layout, GraduationCap, UtensilsCrossed, Newspaper } from "lucide-react"

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useI18n()

  const projects = [
    {
      id: 1,
      title: t.portfolio.p1_title,
      description: t.portfolio.p1_desc,
      category: t.portfolio.categories.ecommerce,
      icon: ShoppingCart,
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 2,
      title: t.portfolio.p2_title,
      description: t.portfolio.p2_desc,
      category: t.portfolio.categories.corporate,
      icon: Building2,
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 3,
      title: t.portfolio.p3_title,
      description: t.portfolio.p3_desc,
      category: t.portfolio.categories.webapp,
      icon: Layout,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 4,
      title: t.portfolio.p4_title,
      description: t.portfolio.p4_desc,
      category: t.portfolio.categories.education,
      icon: GraduationCap,
      image: "https://images.unsplash.com/photo-1523050335392-9bc5ad064993?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 5,
      title: t.portfolio.p5_title,
      description: t.portfolio.p5_desc,
      category: t.portfolio.categories.restaurant,
      icon: UtensilsCrossed,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 6,
      title: t.portfolio.p6_title,
      description: t.portfolio.p6_desc,
      category: t.portfolio.categories.news,
      icon: Newspaper,
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=600",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative py-32 sm:py-40 px-4 overflow-hidden bg-background"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #0d1b2a 0%, #1b263b 100%)",
          }}
        />
      </div>
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="section-badge">
            {t.portfolio.title}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black elegant-gradient-text mb-6">
            {t.portfolio.title}
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto leading-relaxed">
            {t.portfolio.desc}
          </p>
        </div>

        {/* Grid using updated components */}
        <CardGrid>
          {projects.map((project, index) => (
            <FeatureCard
              key={project.id}
              title={project.title}
              description={project.description}
              badge={project.category}
              icon={project.icon}
              image={project.image}
              href="#"
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            />
          ))}
        </CardGrid>
      </div>
    </section>
  )
}
