"use client"

import { useEffect, useRef, useState } from "react"
import { useI18n } from "@/lib/i18n"

const avatarColors = [
  { bg: "linear-gradient(135deg, #778da9, #415a77)", initials: "#0d1b2a" },
  { bg: "linear-gradient(135deg, #415a77, #1b263b)", initials: "#e0e1dd" },
  { bg: "linear-gradient(135deg, #1b263b, #0d1b2a)", initials: "#e0e1dd" },
]

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useI18n()

  const testimonials = [
    {
      id: 1,
      name: t.testimonials.t1_name,
      role: t.testimonials.t1_role,
      content: t.testimonials.t1_content,
      rating: 5,
    },
    {
      id: 2,
      name: t.testimonials.t2_name,
      role: t.testimonials.t2_role,
      content: t.testimonials.t2_content,
      rating: 5,
    },
    {
      id: 3,
      name: t.testimonials.t3_name,
      role: t.testimonials.t3_role,
      content: t.testimonials.t3_content,
      rating: 5,
    },
  ]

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
      id="testimonials"
      ref={sectionRef}
      className="relative py-32 sm:py-36 px-4 overflow-hidden bg-background"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #1b263b 0%, #0d1b2a 100%)",
          }}
        />
      </div>
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="section-badge">
            Happy Clients
          </span>
          <h2 className="text-4xl md:text-5xl font-black elegant-gradient-text mb-5">
            {t.testimonials.title}
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto leading-relaxed">
            {t.testimonials.desc}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const avatar = avatarColors[index % avatarColors.length]
            return (
              <div
                key={testimonial.id}
                className={`group relative bg-card/40 rounded-[2rem] p-10
                border border-border/50 card-depth-1 card-hover
                hover:card-depth-3 hover:border-primary/40 backdrop-blur-sm
                transition-all duration-500 overflow-hidden ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Large quote decoration */}
                <div className="absolute top-6 right-8 opacity-[0.05] group-hover:opacity-[0.08] transition-opacity duration-300 pointer-events-none">
                  <svg className="w-16 h-16 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Stars */}
                <div className="flex gap-1.5 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 text-primary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Review text */}
                <p className="text-foreground/80 leading-relaxed mb-10 text-base font-medium italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-5">
                  {/* Avatar */}
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg group-hover:scale-105 transition-transform duration-300 shrink-0"
                    style={{ background: avatar.bg, color: avatar.initials }}
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-base">{testimonial.name}</h4>
                    <p className="text-xs font-black uppercase tracking-widest text-primary/70">{testimonial.role}</p>
                  </div>
                </div>

                {/* Subtle glow overlay */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
