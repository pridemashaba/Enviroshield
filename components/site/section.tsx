import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>
}

export function Section({
  id,
  tone = "white",
  children,
}: {
  id?: string
  tone?: "white" | "mist"
  children: React.ReactNode
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-16 lg:py-24", tone === "mist" ? "bg-mist" : "bg-white")}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-3xl lg:mb-12">
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-navy lg:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-slate-600">{intro}</p>}
    </div>
  )
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-slate-700">
          <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
