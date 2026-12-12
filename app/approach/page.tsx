import { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Our Approach | ${BRAND.name}`,
  description: `The consulting approach and methodology of ${BRAND.name} for occupational health, safety and environmental services.`,
  openGraph: {
    title: `Our Approach | ${BRAND.name}`,
    description: `The consulting approach and methodology of ${BRAND.name} for occupational health, safety and environmental services.`,
    type: "website",
    url: "/approach",
  },
}

const PHASES = [
  {
    step: "01",
    title: "Engagement & Discovery",
    description:
      "We begin by understanding your organisation, operations, risks and objectives through initial consultation and site review.",
  },
  {
    step: "02",
    title: "Assessment & Analysis",
    description:
      "We conduct assessments, inspections and risk analyses to identify hazards, compliance gaps and improvement opportunities.",
  },
  {
    step: "03",
    title: "Recommendation & Planning",
    description:
      "We provide practical, prioritised recommendations and implementation plans tailored to your organisation and resources.",
  },
  {
    step: "04",
    title: "Implementation Support",
    description:
      "We support the implementation of controls, documentation, training and systems to embed sustainable improvements.",
  },
  {
    step: "05",
    title: "Review & Continual Improvement",
    description:
      "We support ongoing review, monitoring and continual improvement so your health, safety and environmental performance keeps pace with your organisation.",
  },
]

export default function ApproachPage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Our Approach", href: "/approach" }]} />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">Our Approach</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A structured, collaborative consulting methodology that delivers
              practical, compliant and sustainable health, safety and
              environmental outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-3 gap-8">
            {PHASES.map((phase, idx) => (
              <div key={idx} className="p-8 rounded-lg border border-slate-200 bg-white hover:border-forest hover:shadow-lg transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-8 w-8 rounded-full bg-forest text-white flex items-center justify-center text-sm font-bold">
                    {phase.step}
                  </span>
                  <h3 className="text-lg font-semibold text-deep">{phase.title}</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2 className="text-3xl font-bold text-deep tracking-tight text-center mb-8">Principles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Practical recommendations suited to your organisation",
              "Independent advice grounded in regulatory requirements",
              "Collaborative engagement with your team at every stage",
              "Sustainable systems for continual improvement",
            ].map((principle, idx) => (
              <div key={idx} className="p-6 rounded-lg border border-slate-200 bg-white flex items-start gap-3">
                <span className="mt-1 h-5 w-5 rounded-full bg-light text-forest flex items-center justify-center text-xs font-semibold">✓</span>
                <p className="text-slate-600 text-sm leading-relaxed">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
