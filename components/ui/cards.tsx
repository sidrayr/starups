import * as React from "react"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description: string
  icon?: LucideIcon
  image?: string
  badge?: string
  href?: string
}

export function FeatureCard({
  title,
  description,
  icon: Icon,
  image,
  badge,
  href,
  className,
  ...props
}: CardProps) {
  const CardContent = (
    <div
      className={cn(
        "group relative h-full overflow-hidden rounded-[2rem] border border-border/50 bg-card/40 p-8 shadow-2xl transition-all hover:border-primary/50 backdrop-blur-sm card-hover",
        className
      )}
      role="article"
      aria-label={`Feature card: ${title}`}
      {...props}
    >
      {image && (
        <div className="mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-border/30">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}
      
      <div className="flex items-center justify-between mb-4">
        {Icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
        )}

        {badge && (
          <span className="inline-block rounded-full bg-secondary/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary border border-primary/20">
            {badge}
          </span>
        )}
      </div>

      <h3 className="mb-3 text-2xl font-black tracking-tight text-foreground group-hover:elegant-gradient-text transition-colors duration-300">
        {title}
      </h3>
      
      <p className="text-foreground/70 line-clamp-3 text-sm leading-relaxed mb-6 font-medium">
        {description}
      </p>

      <div className="mt-auto flex items-center text-xs font-black uppercase tracking-[0.2em] text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">
        View Project <span className="ml-2 font-bold">→</span>
      </div>

      {/* Subtle glow overlay */}
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
        {CardContent}
      </a>
    )
  }

  return CardContent
}

export function CardGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("grid gap-8 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {children}
    </div>
  )
}
