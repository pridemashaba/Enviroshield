import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { SERVICES } from "@/lib/constants"

export function ServiceOverviewSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-deep tracking-tight mb-3">Our Service Divisions</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Comprehensive consulting services across occupational health,
            environmental health, and training & capacity building.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <Link key={service.id} href={service.href} className="group block">
              <div className="p-8 rounded-lg border border-slate-200 bg-white hover:border-forest hover:shadow-md transition-all">
                <h3 className="text-xl font-semibold text-deep mb-2 group-hover:text-forest transition-colors">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-forest">
                  Explore <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
