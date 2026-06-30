"use client";

import { useEffect, useRef, useState } from "react";
import { Palette, Code2, Zap, Wrench, MonitorSmartphone, ArrowRight, ArrowLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { t, lang } = useI18n();

  // Map icons to the list of services
  const icons = [Palette, Code2, Zap, Wrench, MonitorSmartphone];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Ensure t.services.list is treated as an array
  const servicesList = Array.isArray(t.services.list) ? t.services.list : [];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-32 sm:py-40 px-4 overflow-hidden bg-background"
    >
      {/* Background accent blobs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Section label */}
          <span className="section-badge">
            What We Offer
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black elegant-gradient-text mb-6">
            {t.services.title}
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            {t.services.desc}
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service: any, index: number) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={index}
                className={`group relative bg-card/40 rounded-[2.5rem] p-10
                  border border-border/50 card-depth-1 card-hover
                  hover:card-depth-3 hover:border-primary/50 backdrop-blur-md
                  transition-all duration-500 overflow-hidden ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12"
                  }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Top gradient bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary to-primary
                    scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                />

                {/* Icon circle */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 bg-secondary/10 border border-secondary/20 shadow-xl">
                  <Icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-2xl font-black text-foreground mb-4 group-hover:elegant-gradient-text transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-foreground/70 leading-relaxed mb-8 text-base">
                  {service.desc}
                </p>

                {/* Read more link */}
                <div
                  className={`flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest
                    opacity-0 group-hover:opacity-100 transition-all duration-300
                    ${lang === "AR" ? "translate-x-4" : "-translate-x-2"}
                    group-hover:translate-x-0`}
                >
                  <span>{t.services.readMore}</span>
                  {lang === "AR" ? (
                    <ArrowLeft className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </div>

                {/* Glow overlay */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
