import Link from "next/link"
import { cn } from "@/lib/utils"

const VARIANTS = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "border border-navy/25 bg-white text-navy hover:border-navy hover:bg-mist",
  light: "bg-white text-navy hover:bg-brand-tint",
  outlineLight: "border border-white/40 text-white hover:border-white hover:bg-white/10",
}

export function ButtonLink({
  href,
  variant = "primary",
  className,
  onClick,
  children,
}: {
  href: string
  variant?: keyof typeof VARIANTS
  className?: string
  onClick?: () => void
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "min-h-12 items-center justify-center rounded px-6 py-3 text-center text-sm font-semibold transition-colors",
        className ?? "inline-flex",
        VARIANTS[variant],
      )}
    >
      {children}
    </Link>
  )
}
