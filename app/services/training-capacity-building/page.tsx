import { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Training & Capacity Building | ${BRAND.name}`,
  description: `Workplace training, workshops and awareness sessions for health, safety and environmental management from ${BRAND.name}.`,
  openGraph: {
    title: `Training & Capacity Building | ${BRAND.name}`,
    description: `Workplace training, workshops and awareness sessions for health, safety and environmental management from ${BRAND.name}.`,
    type: "website",
    url: "/services/training-capacity-building",
  },
}

const TRAINING_AREAS = [
  {
    title: "Occupational Health & Safety Awareness",
    topics: ["General workplace safety", "Hazard identification", "Personal protective equipment", "Emergency procedures"],
    description:
      "Awareness sessions that build a foundation of safety knowledge among workers, supervisors and management.",
  },
  {
    title: "Environmental Health Training",
    topics: ["Hygiene and sanitation", "Waste handling", "Environmental awareness", "Community health"],
    description:
      "Training focused on environmental health practices that protect workers, facilities and surrounding communities.",
  },
  {
    title: "Risk Assessment Workshops",
    topics: ["Hazard identification", "Risk rating", "Control selection", "Documentation"],
    description:
      "Practical workshops that equip teams to conduct and document risk assessments relevant to their work areas.",
  },
  {
    title: "Capacity Building Programmes",
    topics: ["Safety management systems", "Compliance readiness", "Incident investigation", "Auditing fundamentals"],
    description:
      "Longer-term capacity-building support to strengthen organisational systems, processes and internal capability.",
  },
]

export default function TCBPage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Our Services", href: "/services" },
            { label: "Training & Capacity Building", href: "/services/training-capacity-building" },
          ]} />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">Training &amp; Capacity Building</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Targeted training, workshops and awareness sessions that build
              organisational capability in health, safety and environmental
              management.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          {TRAINING_AREAS.map((area, idx) => (
            <div key={idx} className="mb-12 last:mb-0 p-8 rounded-lg border border-slate-200 bg-white hover:border-forest transition-colors">
              <div className="flex items-start gap-4">
                <span className="mt-1 h-10 w-10 rounded-lg bg-light flex items-center justify-center text-forest text-xl font-bold">{idx + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold text-deep mb-2">{area.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-3">{area.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {area.topics.map((topic) => (
                      <span key={topic} className="px-2.5 py-1 rounded-md bg-off-white text-slate-600 text-xs font-medium border border-slate-200">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="bg-forest rounded-xl p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Build Organisational Capability</h2>
            <p className="text-light/90 text-lg mb-8 max-w-xl">
              Knowledgeable teams make safer workplaces. Our training and
              capacity-building programmes develop practical skills and
              awareness that support sustainable health, safety and
              environmental performance.
            </p>
            <a
              href="/request-quote"
              className="inline-block bg-gold text-deep font-semibold px-6 py-3 rounded-lg hover:bg-deep hover:text-white transition-colors"
            >
              Discuss Training Needs
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
