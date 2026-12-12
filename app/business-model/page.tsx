import { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Business Model & Engagement | ${BRAND.name}`,
  description: `How ${BRAND.name} engages with clients and delivers occupational health, safety and environmental consulting services.`,
  openGraph: {
    title: `Business Model & Engagement | ${BRAND.name}`,
    description: `How ${BRAND.name} engages with clients and delivers occupational health, safety and environmental consulting services.`,
    type: "website",
    url: "/business-model",
  },
}

export default function BusinessModelPage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Business Model & Engagement", href: "/business-model" },
          ]} />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">Business Model &amp; Engagement</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              How we work with organisations to deliver health, safety and
              environmental consulting services.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "Consulting Engagement",
                description:
                  "Project-based consulting engagements scoped to your specific needs, from single assessments to comprehensive programmes.",
                value: "Flexible, outcome-focused delivery.",
              },
              {
                title: "Advisory Support",
                description:
                  "Ongoing advisory support to help organisations maintain compliance, respond to incidents and manage evolving risks.",
                value: "Continued access to consulting expertise.",
              },
              {
                title: "Training Delivery",
                description:
                  "Training and capacity-building sessions delivered on-site or virtually, tailored to your workforce and industry.",
                value: "Practical skill development for your team.",
              },
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-lg border border-slate-200 bg-white hover:border-forest transition-colors">
                <h3 className="text-xl font-semibold text-deep mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{item.description}</p>
                <p className="text-sm font-medium text-forest">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="bg-forest rounded-xl p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Engage With Us</h2>
            <p className="text-light/90 text-lg mb-8 max-w-xl">
              We work with organisations of all sizes across industrial,
              commercial and public sectors. Contact us to discuss your
              occupational health, safety or environmental consulting needs.
            </p>
            <a
              href="/request-quote"
              className="inline-block bg-gold text-deep font-semibold px-6 py-3 rounded-lg hover:bg-deep hover:text-white transition-colors"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
