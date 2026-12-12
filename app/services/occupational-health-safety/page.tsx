import { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Occupational Health & Safety | ${BRAND.name}`,
  description: `Workplace inspections, risk assessments, compliance support and safety documentation from ${BRAND.name}.`,
  openGraph: {
    title: `Occupational Health & Safety | ${BRAND.name}`,
    description: `Workplace inspections, risk assessments, compliance support and safety documentation from ${BRAND.name}.`,
    type: "website",
    url: "/services/occupational-health-safety",
  },
}

const SERVICES = [
  {
    title: "Workplace Inspections",
    description:
      "Systematic workplace inspections to identify hazards, assess working conditions and verify that safety controls are in place and functioning effectively.",
    value: "Early hazard detection, reduced incident risk and demonstrable due diligence for management and regulators.",
  },
  {
    title: "Risk Assessments",
    description:
      "Formal risk assessments covering tasks, processes and environments, with documented hazard identification, risk rating and control recommendations aligned to recognised methodologies.",
    value: "A clear understanding of workplace risks and a prioritised plan for eliminating or reducing them.",
  },
  {
    title: "Compliance Support",
    description:
      "Guidance on occupational health and safety regulatory obligations, helping organisations understand and meet applicable requirements for their industry and operations.",
    value: "Reduced risk of non-compliance, penalties and operational disruption through proactive regulatory alignment.",
  },
  {
    title: "Safety Documentation",
    description:
      "Development of safety policies, procedures, safe work method statements, registers and other documentation required to support a compliant safety management system.",
    value: "Consistent, auditable safety documentation that supports worker safety and regulatory inspection readiness.",
  },
  {
    title: "Safety Awareness Programmes",
    description:
      "Awareness sessions and communications designed to build safety consciousness among workers, supervisors and management across all levels of the organisation.",
    value: "Improved safety culture, worker engagement and day-to-day safe work practices.",
  },
]

export default function OHSSPage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Our Services", href: "/services" },
            { label: "Occupational Health & Safety", href: "/services/occupational-health-safety" },
          ]} />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">Occupational Health &amp; Safety</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Protecting people at work through workplace inspections, risk
              assessments, compliance support, safety documentation and
              awareness programmes.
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
            <h2 className="text-3xl font-bold mb-4">Prioritise Workplace Safety</h2>
            <p className="text-light/90 text-lg mb-8 max-w-xl">
              Organisations have a duty of care to their workers. Our
              occupational health and safety services help you identify risk,
              meet compliance obligations and create safer working
              environments.
            </p>
            <a
              href="/request-quote"
              className="inline-block bg-gold text-deep font-semibold px-6 py-3 rounded-lg hover:bg-deep hover:text-white transition-colors"
            >
              Request a Safety Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
