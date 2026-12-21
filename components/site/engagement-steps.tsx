import { ENGAGEMENT_STEPS } from "@/lib/site-content"

/** Enquiry, Consultation, Scope of Work, Proposal, Agreement, Delivery. */
export function EngagementSteps() {
  return (
    <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {ENGAGEMENT_STEPS.map((step, index) => (
        <li key={step.title} className="border-t-2 border-brand pt-5">
          <span className="text-sm font-semibold text-brand">Step {index + 1}</span>
          <h3 className="mt-1 text-lg font-semibold text-navy">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
        </li>
      ))}
    </ol>
  )
}
