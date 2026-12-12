"use client"

import { ShieldCheck, Users, HandHeart, Building } from "lucide-react"

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Regulatory Compliance",
    description: "Helping organisations meet occupational health, safety and environmental regulatory obligations.",
  },
  {
    icon: Users,
    title: "Worker Protection",
    description: "Practical workplace safety programmes designed to protect people at every level of your organisation.",
  },
  {
    icon: HandHeart,
    title: "Environmental Stewardship",
    description: "Environmental health assessments and management that preserve natural environments.",
  },
  {
    icon: Building,
    title: "Industry Experience",
    description: "Proven consulting experience across industrial, commercial and public sector environments.",
  },
]

export function WhyUsSection() {
  return (
    <section className="py-20 bg-off-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-deep tracking-tight mb-3">Why Work With Us</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Organisations partner with us for practical, compliant and
            people-focused health, safety and environmental consulting.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => (
            <div key={idx} className="p-6 rounded-lg border border-slate-200 bg-white">
              <div className="h-12 w-12 rounded-lg bg-forest/10 flex items-center justify-center text-forest mb-4">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-deep mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
