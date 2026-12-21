import { CtaBand } from "@/components/site/cta-band"
import { EngagementSteps } from "@/components/site/engagement-steps"
import { PageHero } from "@/components/site/page-hero"
import { CheckList, Section, SectionHeading } from "@/components/site/section"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Business Model & Engagement",
  "Project-based consulting, ongoing advisory support, training delivery and tailored engagements, with a clear process from enquiry to delivery.",
  "/business-model",
)

const MODELS = [
  {
    title: "Project-Based Consulting",
    description:
      "Project-based consulting engagements scoped to your specific needs, from single assessments to comprehensive programmes.",
    suited: "A defined need with a clear start and end, such as an inspection or risk assessment.",
    deliverables: ["Assessment or inspection findings", "Prioritised recommendations", "Agreed safety documentation"],
  },
  {
    title: "Ongoing Advisory Support",
    description:
      "Ongoing advisory support to help organisations maintain compliance, respond to incidents and manage evolving risks.",
    suited: "Organisations that want continued access to consulting expertise.",
    deliverables: ["Advice on health, safety and environmental matters", "Periodic review", "Support with documentation"],
  },
  {
    title: "Training Delivery",
    description:
      "Training and capacity-building sessions delivered on-site or virtually, tailored to your workforce and industry.",
    suited: "Teams that need practical skills or greater awareness.",
    deliverables: ["Agreed training content", "Facilitated sessions or workshops", "Practical skill development"],
  },
  {
    title: "Tailored Consulting Engagements",
    description:
      "A combination of assessment, documentation, advisory and training services, brought together in one scope of work.",
    suited: "Organisations with several related needs, sites or teams.",
    deliverables: ["One agreed scope across services", "Deliverables for each part of the work", "Coordinated recommendations"],
  },
]

export default function BusinessModelPage() {
  return (
    <>
      <PageHero
        title="Business Model & Engagement"
        breadcrumbs={[{ label: "Business Model & Engagement", href: "/business-model" }]}
      >
        <p>
          Choose the way of working that suits your organisation. Each engagement is scoped to your size, activities,
          risk profile and operational needs.
        </p>
      </PageHero>

      <Section>
        <SectionHeading title="Ways to work with us" />
        <div className="grid gap-6 lg:grid-cols-2">
          {MODELS.map((model) => (
            <article key={model.title} className="flex flex-col rounded border border-slate-200 p-7 lg:p-9">
              <h3 className="text-2xl font-semibold tracking-tight text-navy">{model.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{model.description}</p>
              <p className="mt-5 leading-relaxed text-slate-700">
                <span className="font-semibold text-navy">Best suited to: </span>
                {model.suited}
              </p>
              <div className="mt-6 border-t border-slate-200 pt-6">
                <h4 className="mb-4 font-semibold text-navy">Typical deliverables</h4>
                <CheckList items={model.deliverables} />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-prose leading-relaxed text-slate-600">
          These deliverables are examples. What you receive depends on your engagement and is confirmed in writing in
          the scope of work before we start.
        </p>
      </Section>

      <Section tone="mist">
        <SectionHeading
          title="From enquiry to delivery"
          intro="Six steps, with nothing starting until you have agreed to the scope and terms."
        />
        <EngagementSteps />
      </Section>

      <CtaBand
        heading="Engage with us"
        body="We work with organisations of all sizes across the industrial, commercial and public sectors. Tell us what you need and we will discuss the best way to work together."
      />
    </>
  )
}
