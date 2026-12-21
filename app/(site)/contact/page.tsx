import { Clock, Mail, Phone } from "lucide-react"
import { ContactFormClient } from "@/components/contact-form-client"
import { ButtonLink } from "@/components/site/button-link"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"
import { COMPANY_CONTACT } from "@/lib/constants"
import { pageMetadata } from "@/lib/metadata"
import { PHONE_NUMBERS } from "@/lib/site-content"

export const metadata = pageMetadata(
  "Contact Us",
  "Contact EnviroShield Consulting by telephone, email or online form about occupational health, safety and environmental consulting.",
  "/contact",
)

const cardClass = "flex items-start gap-4 rounded border border-slate-200 bg-white p-5"
const contactLinkClass = `${cardClass} transition-colors hover:border-brand`
const iconClass = "mt-0.5 h-5 w-5 shrink-0 text-brand"

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" breadcrumbs={[{ label: "Contact Us", href: "/contact" }]}>
        <p>Get in touch to discuss your occupational health, safety or environmental consulting needs.</p>
      </PageHero>

      <Section tone="mist">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-14">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy">Get in touch</h2>
            <div className="mt-6 space-y-3">
              {PHONE_NUMBERS.map((phone) => (
                <a key={phone.href} href={phone.href} className={contactLinkClass}>
                  <Phone className={iconClass} aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-slate-600">Telephone</span>
                    <span className="block text-lg font-semibold text-navy">{phone.display}</span>
                  </span>
                </a>
              ))}
              <a href={`mailto:${COMPANY_CONTACT.email}`} className={contactLinkClass}>
                <Mail className={iconClass} aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm text-slate-600">Email</span>
                  <span className="block font-semibold text-navy wrap-anywhere">{COMPANY_CONTACT.email}</span>
                </span>
              </a>
              <div className={cardClass}>
                <Clock className={iconClass} aria-hidden="true" />
                <div>
                  <h3 className="text-sm text-slate-600">Business hours</h3>
                  <p className="mt-1 font-semibold text-navy">Monday to Friday, 08:00 to 17:00</p>
                  <p className="mt-1 text-slate-600">Closed on Saturday and Sunday</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded bg-brand-tint p-6">
              <h2 className="text-xl font-semibold text-navy">Need a quote?</h2>
              <p className="mt-2 leading-relaxed text-slate-700">
                Use the quote form to share your service, industry and site details, so we can prepare a proposal.
              </p>
              <ButtonLink href="/request-quote" className="mt-5 inline-flex">
                Request a Quote
              </ButtonLink>
            </div>
          </div>

          <ContactFormClient />
        </div>
      </Section>
    </>
  )
}
