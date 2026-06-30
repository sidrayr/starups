import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { WhyUs } from "@/components/about"
import { Services } from "@/components/services"
import { Portfolio } from "@/components/portfolio"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Problems } from "@/components/problems"
import { Solution } from "@/components/solution"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Hero (جذب) */}
      <Hero />
      
      {/* 2. Problems (ألم العميل) */}
      <Problems />
      
      {/* 3. Solution (طمأنة) */}
      <Solution />
      
      {/* 4. Services (عرض القيمة) */}
      <Services />
      
      {/* 5. Why Us (ثقة) */}
      <WhyUs />
      
      {/* 6. Results/Portfolio (إقناع) */}
      <Portfolio />
      
      {/* 7. Testimonials (إثبات) */}
      <Testimonials />
      
      {/* 8. Unified Contact & CTA (تحويل) */}
      <Contact />
      
      <Footer />
    </main>
  )
}
