"use client"

import Link from "next/link"
import { Factory, Warehouse, LucideBuilding, School } from "lucide-react"

const INDUSTRIES = [
  { name: "Manufacturing & Industrial", icon: Factory },
  { name: "Mining & Resources", icon: Factory },
  { name: "Construction & Engineering", icon: Warehouse },
  { name: "Healthcare & Medical", icon: LucideBuilding },
  { name: "Education & Training", icon: School },
  { name: "Government & Public Sector", icon: LucideBuilding },
]

export function IndustriesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-deep tracking-tight mb-3">Industries We Serve</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We support organisations across a range of sectors with tailored
            health, safety and environmental consulting.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = industry.icon
            return (
              <Link key={idx} href="/industries" className="p-6 rounded-lg border border-slate-200 bg-white hover:border-forest transition-colors">
                <div className="h-10 w-10 rounded-lg bg-light flex items-center justify-center text-forest mb-3">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-deep">{industry.name}</h3>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
