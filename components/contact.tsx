"use client"

import { useEffect, useRef, useState } from "react"
import { useI18n } from "@/lib/i18n"
import { Send, Mail, Clock, MessageCircle, MapPin, Instagram, Twitter, Linkedin, Facebook } from "lucide-react"

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { t, lang } = useI18n()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const formData = new FormData(form)

    try {
      const response = await fetch("https://formsubmit.co/ajax/start.tups.0@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setSubmitted(true)
        form.reset()
        setTimeout(() => setSubmitted(false), 5000)
      }
    } catch (error) {
      console.error("Error submitting form:", error)
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 sm:py-48 px-4 overflow-hidden bg-background"
    >
      {/* Unified Background with Smooth Depth */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at 50% 50%, #1b263b 0%, #0d1b2a 100%)",
          }}
        />
      </div>

      {/* Interactive Anti-Gravity Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] animate-float-slow pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[120px] animate-float-delayed pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Unified Header (Merging CTA message) */}
        <div
          className={`text-center mb-24 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="section-badge animate-float">
            {t.finalCta.title}
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black elegant-gradient-text mb-8">
            {t.contact.title}
          </h2>
          <p className="text-foreground/70 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium">
            {t.finalCta.desc}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* ── Contact Info Panel (Left - 5 Columns) ── */}
          <div className="lg:col-span-5 space-y-8 animate-float-slow">
            <div className="bg-card/40 rounded-[2.5rem] p-10 border border-border/50 shadow-2xl backdrop-blur-md">
              <h3 className="text-2xl font-black text-foreground mb-8">
                {t.contact.directTitle}
              </h3>
              
              <div className="space-y-8">
                {/* Email Item */}
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                    <Mail className="w-6 h-6 text-primary group-hover:text-background transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-primary/70 mb-1">{t.contact.emailLabel}</p>
                    <a href="mailto:start.tups.0@gmail.com" className="text-lg text-foreground font-bold hover:text-primary transition-colors">start.tups.0@gmail.com</a>
                  </div>
                </div>

                {/* WhatsApp/Phone Item */}
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-[#25D366]/10 flex items-center justify-center border border-[#25D366]/20 group-hover:bg-[#25D366] group-hover:scale-110 transition-all duration-500">
                    <MessageCircle className="w-6 h-6 text-[#25D366] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-[#25D366] mb-1">WhatsApp</p>
                    <a href="https://wa.me/905364712752" target="_blank" rel="noopener noreferrer" className="text-lg text-foreground font-bold hover:text-[#25D366] transition-colors" dir="ltr">+90 536 471 2752</a>
                  </div>
                </div>

                {/* Location Item */}
                <a 
                  href="https://maps.app.goo.gl/CJGWutLvKv7A9F5A9" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-6 group cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20 group-hover:bg-secondary group-hover:scale-110 transition-all duration-500">
                    <MapPin className="w-6 h-6 text-secondary group-hover:text-background transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-secondary/70 mb-1">{lang === "AR" ? "الموقع" : "Location"}</p>
                    <p className="text-lg text-foreground font-bold group-hover:text-secondary transition-colors">{lang === "AR" ? "انقر لعرض الموقع على الخريطة" : "Click to view location on map"}</p>
                  </div>
                </a>
              </div>

              {/* Social Links */}
              <div className="pt-10 mt-10 border-t border-border/20">
                <p className="text-xs font-black uppercase tracking-widest text-foreground/40 mb-6">{lang === "AR" ? "تابعنا على" : "Follow Us"}</p>
                <div className="flex gap-4">
                  {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center border border-border/50 text-foreground/70 hover:bg-primary hover:text-background hover:scale-110 hover:-translate-y-1 transition-all duration-300"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Working Hours Card */}
            <div className="bg-primary/5 rounded-[2rem] p-8 border border-primary/10 backdrop-blur-sm flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <Clock className="w-6 h-6 text-primary animate-pulse" />
                <p className="font-bold text-foreground">{t.contact.hoursLabel}</p>
              </div>
              <p className="font-black text-primary">24 / 7</p>
            </div>
          </div>

          {/* ── Contact Form Card (Right - 7 Columns) ── */}
          <div className="lg:col-span-7 animate-float">
            <div className="bg-card/40 rounded-[3rem] p-12 border border-border/50 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
              {/* Subtle background pattern */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-8">
                  {/* Name */}
                  <div className="space-y-3">
                    <label className="block text-xs font-black uppercase tracking-[0.2em] text-primary/70 ml-1">
                      {t.contact.name}
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder={t.contact.namePlace}
                      dir={lang === "AR" ? "rtl" : "ltr"}
                      required
                      className="w-full h-16 px-8 py-5 rounded-2xl bg-background/50 border border-border
                        text-foreground placeholder-muted-foreground text-base font-bold
                        focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10
                        hover:border-primary/50 transition-all duration-300"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-3">
                    <label className="block text-xs font-black uppercase tracking-[0.2em] text-primary/70 ml-1">
                      {t.contact.email}
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="example@email.com"
                      dir="ltr"
                      required
                      className="w-full h-16 px-8 py-5 rounded-2xl bg-background/50 border border-border
                        text-foreground placeholder-muted-foreground text-base text-left font-bold
                        focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10
                        hover:border-primary/50 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-3">
                  <label className="block text-xs font-black uppercase tracking-[0.2em] text-primary/70 ml-1">
                    {t.contact.message}
                  </label>
                  <textarea
                    name="message"
                    placeholder={t.contact.msgPlace}
                    rows={6}
                    dir={lang === "AR" ? "rtl" : "ltr"}
                    required
                    className="w-full px-8 py-6 rounded-3xl bg-background/50 border border-border
                      text-foreground placeholder-muted-foreground text-base resize-none font-bold
                      focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10
                      hover:border-primary/50 transition-all duration-300"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="btn-primary w-full h-20 flex items-center justify-center gap-4 text-xl shadow-3xl shadow-primary/30"
                >
                  {submitted ? (
                    <>
                      <div className="w-8 h-8 rounded-full bg-background/20 flex items-center justify-center">
                        <Send className="w-5 h-5 text-background" />
                      </div>
                      {lang === "AR" ? "تم الإرسال بنجاح!" : "Sent Successfully!"}
                    </>
                  ) : (
                    <>
                      <Send className="w-6 h-6" />
                      {t.contact.send}
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
