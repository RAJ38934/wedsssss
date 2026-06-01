import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  title: string
  subtitle?: string
  align?: "left" | "center"
  className?: string
}

export function SectionHeading({ title, subtitle, align = "center", className }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl mb-12",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-primary">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-muted-foreground text-lg leading-relaxed">{subtitle}</p>
      )}
      <div
        className={cn(
          "mt-4 h-1 w-16 bg-accent rounded-full",
          align === "center" && "mx-auto"
        )}
      />
    </div>
  )
}
