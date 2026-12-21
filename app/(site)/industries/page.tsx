import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ButtonLink } from "@/components/site/button-link"
import { CtaBand } from "@/components/site/cta-band"
import { PageHero } from "@/components/site/page-hero"
import { CheckList, Container, Section } from "@/components/site/section"
import { pageMetadata } from "@/lib/metadata"
import { INDUSTRY_LIST, SERVICE_CONTENT, quoteHref } from "@/lib/site-content"

export const metadata = pageMetadata(
  "Industries We Serve",
  "Health, safety and environmental consulting for manufacturing, construction, mining, healthcare, education and government organisations.",
  "/industries",
)

export default function IndustriesPage() {
  return (
    <>
      <PageHero title="Industries We Serve" breadcrumbs={[{ label: "Industries We Serve", href: "/industries" }]}>
        <p>
          We support organisations across industrial, commercial and public sector environments with tailored health,
          safety and environmental consulting.
        </p>
      </PageHero>

      <nav aria-label="Industries on this page" className="border-b border-slate-200 bg-white">
        <Container>
          <ul className="grid py-4 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
            {INDUSTRY_LIST.map((industry) => (
              <li key={industry.id}>
                <a
                  href={`#${industry.id}`}
                  className="flex min-h-11 items-center font-medium text-navy underline-offset-4 hover:text-brand hover:underline"
                >
                  {industry.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {INDUSTRY_LIST.map((industry, index) => (
        <Section key={industry.id} id={industry.id} tone={index % 2 ? "white" : "mist"}>
          <article className="grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <div className="relative aspect-[3/2] overflow-hidden rounded bg-slate-200">
                <Image
                  src={industry.image.src}
                  alt={industry.image.alt}
                  fill
                  sizes="(min-width: 1280px) 480px, (min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h2 className="mt-7 text-balance text-3xl font-semibold tracking-tight text-navy">{industry.name}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{industry.description}</p>
              <div className="mt-7">
                <ButtonLink href={quoteHref({ industry: industry.name })}>
                  Request a Consultation<span className="sr-only"> for {industry.name}</span>
                </ButtonLink>
              </div>
            </div>

            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              <div>
                <h3 className="mb-4 text-lg font-semibold text-navy">Common challenges</h3>
                <ul className="space-y-3">
                  {industry.challenges.map((challenge) => (
                    <li key={challenge} className="border-l-2 border-slate-300 pl-4 leading-relaxed text-slate-700">
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-4 text-lg font-semibold text-navy">Key focus areas</h3>
                <CheckList items={industry.focus} />
              </div>
              <div>
                <h3 className="mb-4 text-lg font-semibold text-navy">Business benefits</h3>
                <CheckList items={industry.benefits} />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold text-navy">Relevant services</h3>
                <ul>
                  {industry.services.map((id) => (
                    <li key={id}>
                      <Link
                        href={SERVICE_CONTENT[id].href}
                        className="group inline-flex min-h-11 items-center gap-2 font-medium text-brand underline-offset-4 hover:underline"
                      >
                        {SERVICE_CONTENT[id].title}
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Section>
      ))}

      <CtaBand
        heading="Tailored consulting for your industry"
        body="Every industry has its own health, safety and environmental challenges. We adapt our services to your sector, operations and regulatory context."
      />
    </>
  )
}
