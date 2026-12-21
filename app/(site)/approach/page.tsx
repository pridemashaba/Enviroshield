import { CtaBand } from "@/components/site/cta-band"
import { PageHero } from "@/components/site/page-hero"
import { CheckList, Section, SectionHeading } from "@/components/site/section"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Our Approach",
  "A five-stage consulting methodology for health, safety and environmental work, from first consultation to review and continual improvement.",
  "/approach",
)

const STAGES = [
  {
    title: "Engagement & Discovery",
    description:
      "We begin by understanding your organisation, operations, risks and objectives through initial consultation and site review.",
    activities: ["Initial consultation", "Review of operations and objectives", "Site review"],
    result: "A shared understanding of what you need",
  },
  {
    title: "Assessment & Analysis",
    description:
      "We conduct assessments, inspections and risk analyses to identify hazards, compliance gaps and improvement opportunities.",
    activities: ["Assessments and inspections", "Risk analysis", "Identification of compliance gaps"],
    result: "A clear picture of your hazards and gaps",
  },
  {
    title: "Recommendation & Planning",
    description:
      "We provide practical, prioritised recommendations and implementation plans tailored to your organisation and resources.",
    activities: ["Prioritised recommendations", "Implementation planning", "Discussion with your team"],
    result: "A plan that suits your organisation",
  },
  {
    title: "Implementation Support",
    description:
      "We support the implementation of controls, documentation, training and systems to embed sustainable improvements.",
    activities: ["Support with controls and systems", "Documentation", "Training and awareness"],
    result: "Improvements that become part of daily work",
  },
  {
    title: "Review & Continual Improvement",
    description:
      "We support ongoing review, monitoring and continual improvement so your health, safety and environmental performance keeps pace with your organisation.",
    activities: ["Ongoing review", "Monitoring support", "Updated recommendations"],
    result: "Performance that keeps pace with change",
  },
]

const PRINCIPLES = [
  { title: "Practical", description: "Practical recommendations suited to your organisation" },
  { title: "Independent", description: "Independent advice grounded in regulatory requirements" },
  { title: "Collaborative", description: "Collaborative engagement with your team at every stage" },
  { title: "Sustainable", description: "Sustainable systems for continual improvement" },
]

export default function ApproachPage() {
  return (
    <>
      <PageHero title="Our Approach" breadcrumbs={[{ label: "Our Approach", href: "/approach" }]}>
        <p>
          A structured, collaborative consulting methodology that delivers practical, compliant and sustainable health,
          safety and environmental outcomes.
        </p>
      </PageHero>

      <Section>
        <SectionHeading
          title="Five stages, from first conversation to review"
          intro="The depth of each stage depends on the size and risk profile of your organisation."
        />
        <ol>
          {STAGES.map((stage, index) => (
            <li key={stage.title} className="group relative flex gap-5 sm:gap-8">
              <div className="flex flex-col items-center">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-base font-semibold tabular-nums text-white sm:h-16 sm:w-16 sm:text-xl">
                  0{index + 1}
                </span>
                <span className="w-0.5 flex-1 bg-brand/25 group-last:hidden" aria-hidden="true" />
              </div>
              <div className="grid flex-1 gap-6 pb-14 group-last:pb-0 lg:grid-cols-[1.4fr_1fr] lg:gap-14 lg:pb-16">
                <div>
                  <h3 className="pt-2 text-2xl font-semibold tracking-tight text-navy sm:pt-4">{stage.title}</h3>
                  <p className="mt-3 max-w-prose text-lg leading-relaxed text-slate-600">{stage.description}</p>
                </div>
                <div className="rounded bg-mist p-6">
                  <CheckList items={stage.activities} />
                  <p className="mt-5 border-t border-slate-300 pt-4 leading-relaxed text-navy">
                    <span className="font-semibold">Result: </span>
                    {stage.result}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="mist">
        <SectionHeading title="Principles that guide our work" />
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((principle) => (
            <div key={principle.title} className="border-t-2 border-brand pt-5">
              <dt className="text-xl font-semibold text-navy">{principle.title}</dt>
              <dd className="mt-2 leading-relaxed text-slate-600">{principle.description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand
        heading="Start with a conversation"
        body="Tell us about your organisation and we will discuss where to begin."
      />
    </>
  )
}
