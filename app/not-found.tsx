import type { Metadata } from "next"
import { ButtonLink } from "@/components/site/button-link"
import { Section } from "@/components/site/section"
import { SiteShell } from "@/components/site/site-shell"

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
}

export default function NotFound() {
  return (
    <SiteShell>
      <Section>
        <h1 className="text-4xl font-semibold tracking-tight text-navy">Page not found</h1>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate-600">
          The page you are looking for does not exist. It may have moved, or the address may be incorrect.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Return to Homepage</ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            View Our Services
          </ButtonLink>
        </div>
      </Section>
    </SiteShell>
  )
}
