import { QuoteFormClient } from "@/components/quote-form-client"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"
import { COMPANY_CONTACT } from "@/lib/constants"
import { pageMetadata } from "@/lib/metadata"
import { ENGAGEMENT_STEPS, PHONE_NUMBERS } from "@/lib/site-content"

export const metadata = pageMetadata(
  "Request a Quote",
  "Request a quote for occupational health and safety, environmental health, or training services. Tell us about your site and requirements.",
  "/request-quote",
)

const contactLinkClass = "inline-block py-1.5 font-semibold text-brand underline-offset-4 hover:underline"

export default function RequestQuotePage() {
  return (
    <>
      <PageHero title="Request a Quote" breadcrumbs={[{ label: "Request a Quote", href: "/request-quote" }]}>
        <p>
          Tell us about your requirements and we will get back to you to discuss the scope and prepare a proposal.
        </p>
      </PageHero>

      <Section tone="mist">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-14">
          <QuoteFormClient />

          <aside className="space-y-10" aria-label="About the quote process">
            <div>
              <h2 className="text-xl font-semibold text-navy">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {ENGAGEMENT_STEPS.slice(1, 4).map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="pt-1 font-semibold text-navy">{step.title}</h3>
                      <p className="mt-1 leading-relaxed text-slate-600">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-t border-slate-300 pt-8">
              <h2 className="text-xl font-semibold text-navy">Prefer to talk?</h2>
              <ul className="mt-3">
                {PHONE_NUMBERS.map((phone) => (
                  <li key={phone.href}>
                    <a href={phone.href} className={contactLinkClass}>
                      {phone.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${COMPANY_CONTACT.email}`} className={`${contactLinkClass} wrap-anywhere`}>
                    {COMPANY_CONTACT.email}
                  </a>
                </li>
              </ul>
              <p className="mt-2 text-slate-600">Monday to Friday, 08:00 to 17:00</p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
