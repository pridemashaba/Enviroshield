import Link from "next/link"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"
import { BRAND, COMPANY_CONTACT, COOKIE_NOTICE_COOKIE } from "@/lib/constants"
import { pageMetadata } from "@/lib/metadata"
import { cn } from "@/lib/utils"

export const metadata = pageMetadata(
  "Cookie Policy",
  "How the N.M. EnviroShield Consulting website uses cookies: one essential cookie, and no advertising or tracking cookies.",
  "/cookie-policy",
)

const headingClass = "mt-12 text-2xl font-semibold tracking-tight text-navy first:mt-0"
const paragraphClass = "mt-4 text-lg leading-relaxed text-slate-700"
const COOKIE_DETAILS = [
  ["Name", COOKIE_NOTICE_COOKIE],
  ["Purpose", "Remembers that you closed the cookie notice"],
  ["Type", "Essential, first-party"],
  ["Kept for", "1 year"],
] as const

const linkClass = "font-medium text-brand underline underline-offset-4 hover:text-navy"

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero title="Cookie Policy" breadcrumbs={[{ label: "Cookie Policy", href: "/cookie-policy" }]}>
        <p>What cookies this website uses and how you can control them.</p>
        <p className="text-base text-slate-300">Last updated: 22 December 2026</p>
      </PageHero>

      <Section>
        <div className="max-w-3xl">
          <h2 className={headingClass}>What cookies are</h2>
          <p className={paragraphClass}>
            Cookies are small text files that a website stores in your browser. They let the website remember
            information between pages or visits.
          </p>

          <h2 className={headingClass}>The cookie we use</h2>
          <p className={paragraphClass}>
            This website uses one cookie. It is essential: it only remembers that you have closed our cookie notice, so
            the notice does not appear on every page.
          </p>
          <dl className="mt-6 divide-y divide-slate-200 rounded border border-slate-200 bg-mist">
            {COOKIE_DETAILS.map(([term, detail]) => (
              <div key={term} className="grid gap-1 px-5 py-3 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-semibold text-navy">{term}</dt>
                <dd className={cn("text-slate-700", term === "Name" && "font-mono text-sm leading-6 wrap-anywhere")}>
                  {detail}
                </dd>
              </div>
            ))}
          </dl>

          <h2 className={headingClass}>Cookies we do not use</h2>
          <p className={paragraphClass}>
            We do not use advertising, analytics, tracking or social media cookies, and we do not sell or share
            information about your visit. If we ever add cookies like these, we will update this policy and ask for your
            consent before setting them.
          </p>

          <h2 className={headingClass}>Our enquiry forms</h2>
          <p className={paragraphClass}>
            When you send an enquiry through our{" "}
            <Link href="/contact" className={linkClass}>
              Contact
            </Link>{" "}
            or{" "}
            <Link href="/request-quote" className={linkClass}>
              Request a Quote
            </Link>{" "}
            form, the details you enter are sent to Formspree, our form provider, so that we can reply to you. Sending a
            form does not set any cookies on this website.
          </p>

          <h2 className={headingClass}>How to control cookies</h2>
          <p className={paragraphClass}>
            You can view and delete cookies in your browser&apos;s settings. If you delete our cookie, the cookie notice
            will simply appear again on your next visit. Blocking it does not stop the website from working.
          </p>

          <h2 className={headingClass}>Questions</h2>
          <p className={paragraphClass}>
            If you have any questions about this policy, please email {BRAND.name} at{" "}
            <a href={`mailto:${COMPANY_CONTACT.email}`} className={`${linkClass} wrap-anywhere`}>
              {COMPANY_CONTACT.email}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  )
}
