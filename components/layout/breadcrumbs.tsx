"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface BreadcrumbItem {
  label: string
  href: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const pathname = usePathname()

  return (
    <nav
      className="flex items-center gap-1 text-xs text-slate-500"
      aria-label="Breadcrumb"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        const isActive = pathname === item.href
        return (
          <div key={item.href} className="flex items-center gap-1">
            {!isLast && <ChevronRight className="h-3 w-3" />}
            <Link
              href={item.href}
              className={cn(
                "transition-colors hover:text-forest",
                isActive ? "text-forest font-medium" : "text-slate-500",
              )}
              aria-current={isActive ? "page" : undefined}
            >
              {item.label}
            </Link>
          </div>
        )
      })}
    </nav>
  )
}
