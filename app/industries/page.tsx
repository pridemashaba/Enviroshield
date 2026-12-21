import { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Industries We Serve | ${BRAND.name}`,
  description: `Industries served by ${BRAND.name} including manufacturing, construction, mining, healthcare, education and government.`,
  openGraph: {
    title: `Industries We Serve | ${BRAND.name}`,
    description: `Industries served by ${BRAND.name} including manufacturing, construction, mining, healthcare, education and government.`,
    type: "website",
    url: "/industries",
  },
}

const INDUSTRIES = [
  {
    name: "Manufacturing & Industrial",
    description:
      "Factory and plant environments with machinery, production lines and workplace safety obligations.",
    focus: [
      "Occupational Health and Safety Management",
      "Occupational Hygiene and Workplace Health",
      "Environmental Management and Compliance",
      "Legislative Compliance, Auditing and Training",
    ],
  },
  {
    name: "Construction & Engineering",
    description:
      "Construction sites and engineering projects with dynamic work environments and high-risk activities.",
    focus: ["Site safety management", "Working at height", "Contractor management", "Excavation safety"],
  },
  {
    name: "Mining & Resources",
    description:
      "Mining and resource extraction operations requiring rigorous health, safety and environmental controls.",
    focus: ["Hazardous substances", "Ventilation and air quality", "Emergency response", "Environmental monitoring"],
  },
  {
    name: "Healthcare & Medical",
    description:
      "Healthcare facilities where hygiene, sanitation and occupational health protect both staff and patients.",
    focus: ["Infection control", "Waste management", "Staff safety", "Environmental hygiene"],
  },
  {
    name: "Education & Training",
    description:
      "Schools, colleges and training institutions responsible for the safety of learners, staff and visitors.",
    focus: ["Facility safety", "Emergency planning", "Hygiene standards", "Occupational health"],
  },
  {
    name: "Government & Public Sector",
    description:
      "Public sector facilities and services serving communities with public accountability and service delivery obligations.",
    focus: ["Public safety", "Facility compliance", "Environmental health", "Risk management"],
  },
]

export default function IndustriesPage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries We Serve", href: "/industries" }]} />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">Industries We Serve</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We support organisations across industrial, commercial and public
              sector environments with tailored health, safety and
              environmental consulting.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry, idx) => (
              <div key={idx} className="p-8 rounded-lg border border-slate-200 bg-white hover:border-forest hover:shadow-lg transition-colors">
                <h3 className="text-xl font-semibold text-deep mb-3">{industry.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{industry.description}</p>
                <h4 className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">Key focus areas:</h4>
                <ul className="text-slate-600 text-xs space-y-1">
                  {industry.focus.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-forest">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="bg-forest rounded-xl p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Tailored Consulting for Your Industry</h2>
            <p className="text-light/90 text-lg mb-8 max-w-xl">
              Every industry has unique health, safety and environmental
              challenges. We adapt our services to your sector, operations and
              regulatory context.
            </p>
            <a
              href="/request-quote"
              className="inline-block bg-gold text-deep font-semibold px-6 py-3 rounded-lg hover:bg-deep hover:text-white transition-colors"
            >
              Request an Industry Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
