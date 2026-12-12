import { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { QuoteFormClient } from "@/components/quote-form-client"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Request a Quote | ${BRAND.name}`,
  description: `Request a professional quote for occupational health, safety and environmental consulting services from ${BRAND.name}.`,
  openGraph: {
    title: `Request a Quote | ${BRAND.name}`,
    description: `Request a professional quote for occupational health, safety and environmental consulting services from ${BRAND.name}.`,
    type: "website",
    url: "/request-quote",
  },
}

export default function RequestQuotePage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Request a Quote", href: "/request-quote" }]} />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">Request a Quote</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Tell us about your requirements and we will get back to you with
              a proposal for occupational health, safety or environmental
              consulting services.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <QuoteFormClient />
        </div>
      </section>
    </div>
  )
}
