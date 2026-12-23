import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { JsonLd } from "@/components/site/json-ld"
import { breadcrumbJsonLd } from "@/lib/seo"

interface BreadcrumbItem {
  label: string
  href: string
}

/**
 * The last item is the current page, so it is shown as text rather than a link.
 * The same trail is published as BreadcrumbList structured data.
 */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <JsonLd data={breadcrumbJsonLd(items)} />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-300">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
            {index === items.length - 1 ? (
              <span aria-current="page" className="font-medium text-white">
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="py-1 underline-offset-4 hover:text-white hover:underline">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
