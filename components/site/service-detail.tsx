import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"
import { ButtonLink } from "@/components/site/button-link"
import { CtaBand } from "@/components/site/cta-band"
import { EngagementSteps } from "@/components/site/engagement-steps"
import { JsonLd } from "@/components/site/json-ld"
import { PageHero } from "@/components/site/page-hero"
import { CheckList, Section, SectionHeading } from "@/components/site/section"
import { serviceJsonLd } from "@/lib/seo"
import { INDUSTRY_LIST, SERVICE_CONTENT, quoteHref, type ServiceId } from "@/lib/site-content"

/** Shared layout for the three service pages. The content lives in lib/site-content.ts. */
export function ServiceDetail({ id }: { id: ServiceId }) {
  const service = SERVICE_CONTENT[id]
  const industries = INDUSTRY_LIST.filter((industry) => industry.services.includes(id))
  const quote = quoteHref({ service: service.title })

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <PageHero
        title={service.title}
        breadcrumbs={[
          { label: "Our Services", href: "/services" },
          { label: service.title, href: service.href },
        ]}
        image={service.image}
        actions={
          <>
            <ButtonLink href={quote} variant="light">
              Request a Quote
            </ButtonLink>
            <ButtonLink href={`#${id}-details`} variant="outlineLight">
              See What We Offer
            </ButtonLink>
          </>
        }
      >
        <p>{service.summary}</p>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-navy lg:text-4xl">
              How this service helps
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{service.intro}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-navy">What is included</h3>
              <CheckList items={service.includes} />
            </div>
            <div>
              <h3 className="mb-4 text-lg font-semibold text-navy">How you benefit</h3>
              <CheckList items={service.benefits} />
            </div>
          </div>
        </div>
      </Section>

      <Section id={`${id}-details`} tone="mist">
        <SectionHeading title={service.categoriesHeading} />
        <div className="grid gap-px overflow-hidden rounded border border-slate-200 bg-slate-200 md:grid-cols-2">
          {service.categories.map((category) => (
            <article key={category.title} className="bg-white p-7 last:odd:md:col-span-2 lg:p-9">
              <h3 className="text-xl font-semibold text-navy">{category.title}</h3>
              <p className="mt-3 max-w-prose leading-relaxed text-slate-600">{category.description}</p>
              {category.value && (
                <p className="mt-5 max-w-prose border-l-2 border-brand pl-4 leading-relaxed text-navy">
                  <span className="font-semibold">Outcome: </span>
                  {category.value}
                </p>
              )}
              {category.topics && (
                <ul className="mt-5 grid gap-x-6 gap-y-2 text-sm text-slate-700 sm:grid-cols-2" aria-label="Topics">
                  {category.topics.map((topic) => (
                    <li key={topic} className="border-l-2 border-brand pl-3">
                      {topic}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading title="Relevant industries" intro="See how this service applies to your sector." />
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <li key={industry.id} className="border-b border-slate-200">
              <Link
                href={`/industries#${industry.id}`}
                className="group flex min-h-16 items-center justify-between gap-4 py-3 font-semibold text-navy transition-colors hover:text-brand"
              >
                {industry.name}
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <SectionHeading
          title="How an engagement works"
          intro="You will know what is included, and what you will receive, before any work begins."
        />
        <EngagementSteps />
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-navy lg:text-4xl">
            Frequently asked questions
          </h2>
          <div className="border-t border-slate-200">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-slate-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-navy transition-colors hover:text-brand">
                  {faq.question}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-prose pb-6 leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand heading={service.cta.heading} body={service.cta.body} label={service.cta.label} href={quote} />
    </>
  )
}
