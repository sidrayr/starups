"use client"

import { useState } from "react"
import { Menu, X, ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n, Language } from "@/lib/i18n"

const languages: Language[] = ["EN", "AR", "TR"]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { lang, setLang, t } = useI18n()

  const menuItems = [
    { label: t.nav.home, href: "#" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.testimonials, href: "#testimonials" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ]

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-b border-border/20 shadow-2xl backdrop-blur-xl bg-background/80" style={{ WebkitBackdropFilter: 'blur(20px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 bg-primary shadow-lg shadow-primary/30">
              <span className="text-background font-black text-xl">S</span>
            </div>
            <span className="text-2xl font-black tracking-tighter elegant-gradient-text">
              Startups
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-foreground/70 hover:text-primary transition-all duration-300 text-sm font-bold relative py-1 tracking-widest uppercase after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:rounded-full hover:after:w-full after:transition-all after:duration-500"
              >
                {item.label}
              </a>
            ))}
            
            {/* Start Now Button */}
            <Button
              className="btn-primary rounded-xl px-6 py-2 h-auto text-xs font-black uppercase tracking-widest group"
            >
              {t.hero.start}
              {lang === "AR" ? (
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              ) : (
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              )}
            </Button>
          </div>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="hidden sm:flex items-center rounded-2xl p-1 bg-card/40 border border-border/50">
              {languages.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-4 py-2 text-xs font-black rounded-xl tracking-widest transition-all duration-500 ${
                    lang === l
                      ? "bg-primary text-background shadow-lg shadow-primary/20"
                      : "text-foreground/60 hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-foreground hover:text-primary hover:bg-white/5"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full right-0 left-0 bg-background/95 backdrop-blur-2xl border-b border-border/50 transition-all duration-500 ${
          isOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-4"
        }`}
      >
        <div className="px-6 py-10 space-y-6">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block text-foreground/70 hover:text-primary transition-all duration-300 text-lg font-black uppercase tracking-widest py-3 border-b border-border/20 last:border-0"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          
          <Button
            className="btn-primary w-full py-6 text-lg font-black uppercase tracking-widest rounded-2xl"
          >
            {t.hero.start}
          </Button>
          
          {/* Mobile Language Switcher */}
          <div className="flex items-center gap-3 pt-6">
            {languages.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`flex-1 py-4 text-sm font-black rounded-2xl transition-all duration-500 ${
                  lang === l
                    ? "bg-primary text-background"
                    : "bg-card/40 text-foreground/60 hover:bg-card"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
