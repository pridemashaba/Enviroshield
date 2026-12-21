import Image from "next/image"
import { PhotoCredit } from "@/components/site/photo-credit"
import { ButtonLink } from "@/components/site/button-link"
import { CtaBand } from "@/components/site/cta-band"
import { PageHero } from "@/components/site/page-hero"
import { CheckList, Section, SectionHeading } from "@/components/site/section"
import { pageMetadata } from "@/lib/metadata"
import { SERVICE_LIST, quoteHref } from "@/lib/site-content"
import { cn } from "@/lib/utils"

export const metadata = pageMetadata(
  "Our Services",
  "Occupational health and safety, environmental health, and training and capacity-building services for industrial, commercial and public sector organisations.",
  "/services",
)

const DELIVERY = [
  { title: "Assessment", description: "We assess your workplace or site to identify risks and obligations." },
  { title: "Recommendation", description: "Practical, compliant recommendations tailored to your organisation." },
  { title: "Implementation", description: "Support implementing controls, documentation and training." },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" breadcrumbs={[{ label: "Our Services", href: "/services" }]}>
        <p>
          Consulting across occupational health and safety, environmental health, and training and capacity building.
          Use one service on its own, or combine them in a single engagement.
        </p>
      </PageHero>

      {SERVICE_LIST.map((service, index) => (
        <Section key={service.id} id={service.id} tone={index % 2 ? "mist" : "white"}>
          <article className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div
              className={cn(
                "relative aspect-[3/2] overflow-hidden rounded bg-slate-200",
                index % 2 === 1 && "lg:order-last",
              )}
            >
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(min-width: 1280px) 580px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              {service.image.credit && <PhotoCredit credit={service.image.credit} />}
            </div>
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-navy">{service.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{service.summary}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="mb-4 font-semibold text-navy">Included activities</h3>
                  <CheckList items={service.categories.map((category) => category.title)} />
                </div>
                <div>
                  <h3 className="mb-4 font-semibold text-navy">How you benefit</h3>
                  <CheckList items={service.benefits} />
                </div>
              </div>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={service.href}>
                  Learn More<span className="sr-only"> about {service.title}</span>
                </ButtonLink>
                <ButtonLink href={quoteHref({ service: service.title })} variant="secondary">
                  Request a Consultation<span className="sr-only"> for {service.title}</span>
                </ButtonLink>
              </div>
            </div>
          </article>
        </Section>
      ))}

      <Section tone="mist">
        <SectionHeading title="How we deliver" />
        <ol className="grid gap-8 md:grid-cols-3">
          {DELIVERY.map((step, index) => (
            <li key={step.title} className="border-t-2 border-brand pt-5">
              <span className="text-sm font-semibold text-brand">Step {index + 1}</span>
              <h3 className="mt-1 text-xl font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <ButtonLink href="/approach" variant="secondary">
            Read About Our Approach
          </ButtonLink>
        </div>
      </Section>

      <CtaBand
        heading="Not sure which service you need?"
        body="Describe your situation and we will help you work out the right starting point."
      />
    </>
  )
}
