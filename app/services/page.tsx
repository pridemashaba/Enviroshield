import { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Our Services | ${BRAND.name}`,
  description: `Occupational health, safety, environmental health and training services from ${BRAND.name}.`,
  openGraph: {
    title: `Our Services | ${BRAND.name}`,
    description: `Occupational health, safety, environmental health and training services from ${BRAND.name}.`,
    type: "website",
    url: "/services",
  },
}

export default function ServicesPage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Our Services", href: "/services" }]} />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">Our Services</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive consulting across occupational health, safety,
              environmental health, and training & capacity building.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                id: "occupational-health-safety",
                title: "Occupational Health & Safety",
                desc: "Workplace inspections, risk assessments, compliance support, safety documentation and awareness programmes.",
                href: "/services/occupational-health-safety",
              },
              {
                id: "environmental-health",
                title: "Environmental Health",
                desc: "Environmental health assessments, hygiene, sanitation and waste management services.",
                href: "/services/environmental-health",
              },
              {
                id: "training-capacity-building",
                title: "Training & Capacity Building",
                desc: "Targeted training, workshops and awareness sessions for health, safety and environmental management.",
                href: "/services/training-capacity-building",
              },
            ].map((service) => (
              <div key={service.id} className="p-8 rounded-lg border border-slate-200 bg-white hover:border-forest hover:shadow-lg transition-all group">
                <div className="h-14 w-14 rounded-xl bg-light flex items-center justify-center text-forest mb-6 group-hover:bg-forest group-hover:text-white transition-colors">
                  <span className="text-2xl">{service.id === "occupational-health-safety" ? "🛡️" : service.id === "environmental-health" ? "🌿" : "📚"}</span>
                </div>
                <h3 className="text-xl font-semibold text-deep mb-3 group-hover:text-forest transition-colors">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.desc}</p>
                <a
                  href={service.href}
                  className="text-sm font-medium text-forest flex items-center gap-1.5 hover:gap-3 transition-colors"
                >
                  Learn more
                  <span className="h-4 w-4">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2 className="text-3xl font-bold text-deep tracking-tight text-center mb-12">How We Deliver</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Assessment", desc: "We assess your workplace or site to identify risks and obligations." },
              { step: "02", title: "Recommendation", desc: "Practical, compliant recommendations tailored to your organisation." },
              { step: "03", title: "Implementation", desc: "Support implementing controls, documentation and training." },
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-lg border border-slate-200 bg-white text-center">
                <span className="text-xs font-bold text-gold uppercase tracking-wider mb-3 block">{item.step}</span>
                <h3 className="text-lg font-semibold text-deep mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
