"use client"

import { CardGrid, FeatureCard } from "@/components/ui/cards"
import { Zap, Shield, Smartphone, Globe, Headphones, BarChart } from "lucide-react"

export default function DemoPage() {
  const demos = [
    {
      title: "Fast Performance",
      description: "Optimized for speed and efficiency, ensuring your application runs smoothly on all devices and network conditions.",
      icon: Zap,
      badge: "Performance",
    },
    {
      title: "Secure by Design",
      description: "Built with industry-leading security practices to protect your data and privacy from the ground up.",
      icon: Shield,
      badge: "Security",
    },
    {
      title: "Mobile Friendly",
      description: "A seamless experience across smartphones, tablets, and desktops with fully responsive layouts.",
      icon: Smartphone,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Global Reach",
      description: "Multi-language support and internationalization out of the box to help you reach customers everywhere.",
      icon: Globe,
      image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "24/7 Support",
      description: "Our dedicated support team is always here to help you with any questions or technical issues you may encounter.",
      icon: Headphones,
      badge: "Support",
    },
    {
      title: "Advanced Analytics",
      description: "Track your progress with real-time data and detailed reports to make informed business decisions.",
      icon: BarChart,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
    },
  ]

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Modern Card Components
          </h1>
          <p className="mt-4 text-xl text-slate-600">
            A demonstration of the accessible, responsive, and reusable card system built with shadcn/ui principles.
          </p>
        </div>

        <CardGrid>
          {demos.map((demo, index) => (
            <FeatureCard
              key={demo.title}
              title={demo.title}
              description={demo.description}
              icon={demo.icon}
              image={demo.image}
              badge={demo.badge}
              className="animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both"
              style={{ animationDelay: `${index * 100}ms` }}
            />
          ))}
        </CardGrid>

        <section className="mt-20 rounded-3xl bg-blue-600 p-8 text-center text-white sm:p-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to get started?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            Integrate these components today to build a beautiful, high-performance application with ease.
          </p>
          <button 
            className="mt-8 rounded-full bg-white px-8 py-3 text-lg font-bold text-blue-600 shadow-lg transition-transform hover:scale-105 active:scale-95"
            aria-label="Get started today"
          >
            Get Started
          </button>
        </section>
      </div>
    </main>
  )
}
