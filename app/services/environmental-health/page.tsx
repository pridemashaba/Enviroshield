import { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Environmental Health | ${BRAND.name}`,
  description: `Environmental health assessments, hygiene, sanitation and waste management from ${BRAND.name}.`,
  openGraph: {
    title: `Environmental Health | ${BRAND.name}`,
    description: `Environmental health assessments, hygiene, sanitation and waste management from ${BRAND.name}.`,
    type: "website",
    url: "/services/environmental-health",
  },
}

const SERVICES = [
  {
    title: "Environmental Health Assessments",
    description:
      "Assessments of environmental health factors affecting workplaces, facilities and surrounding communities, including identification of hazards and recommendations for improvement.",
    value: "Clear insight into environmental health risks and practical steps to protect workers, communities and the environment.",
  },
  {
    title: "Hygiene & Sanitation",
    description:
      "Hygiene and sanitation assessments and guidance for workplaces, facilities and public environments, supporting clean, safe and healthy conditions.",
    value: "Improved hygiene standards, reduced illness transmission and healthier environments for workers and visitors.",
  },
  {
    title: "Waste Management",
    description:
      "Waste management assessments and advice covering waste classification, handling, storage and disposal practices to support compliant and environmentally responsible operations.",
    value: "Reduced environmental impact, compliant waste handling and lower disposal risk.",
  },
  {
    title: "Environmental Monitoring Support",
    description:
      "Support for monitoring environmental conditions relevant to health and safety, helping organisations track performance and respond to issues as they arise.",
    value: "Ongoing visibility of environmental health performance and early identification of emerging issues.",
  },
]

export default function EHPage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Our Services", href: "/services" },
            { label: "Environmental Health", href: "/services/environmental-health" },
          ]} />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">Environmental Health</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Environmental health assessments, hygiene, sanitation and waste
              management services that safeguard communities and natural
              environments.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <div key={idx} className="p-8 rounded-lg border border-slate-200 bg-white hover:border-forest hover:shadow-lg transition-colors">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light text-forest text-xs font-semibold mb-4">
                  {idx + 1}
                </span>
                <h3 className="text-xl font-semibold text-deep mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{service.description}</p>
                <p className="text-sm font-medium text-forest leading-relaxed">{service.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="bg-forest rounded-xl p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Protect Environments &amp; Communities</h2>
            <p className="text-light/90 text-lg mb-8 max-w-xl">
              Environmental health is about more than compliance — it is about
              protecting people and the natural environments in which they
              live and work. Our services support healthier, more sustainable
              operations.
            </p>
            <a
              href="/request-quote"
              className="inline-block bg-gold text-deep font-semibold px-6 py-3 rounded-lg hover:bg-deep hover:text-white transition-colors"
            >
              Request an Environmental Health Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
