import type { Metadata } from "next"
import * as React from "react"
import { Mail, MapPin, Phone } from "lucide-react"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { BRAND } from "@/lib/constants"
import { ContactFormClient } from "@/components/contact-form-client"

export const metadata: Metadata = {
  title: `Contact Us | ${BRAND.name}`,
  description: `Contact ${BRAND.name} for occupational health, safety and environmental consulting services.`,
  openGraph: {
    title: `Contact Us | ${BRAND.name}`,
    description: `Contact ${BRAND.name} for occupational health, safety and environmental consulting services.`,
    type: "website",
    url: "/contact",
  },
}

export default function ContactPage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us", href: "/contact" }]} />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">Contact Us</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Get in touch with {BRAND.name} to discuss your occupational
              health, safety or environmental consulting needs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-deep tracking-tight">Get in Touch</h2>
              <p className="text-slate-600 leading-relaxed">
                We welcome enquiries about occupational health, safety and
                environmental consulting services. Send us a message using the
                form below and we will respond as soon as possible.
              </p>
              <div className="space-y-4">
                <ContactItem icon="mail" label="Email" value="nmenviroshieldconsulting@gmail.com" href="mailto:nmenviroshieldconsulting@gmail.com" />
                <ContactItem icon="phone" label="Phone" value="081 856 0834 / 062 097 2336" href="tel:0818560834" />
              </div>
              <div className="p-6 rounded-lg border border-slate-200 bg-white">
                <h3 className="text-lg font-semibold text-deep mb-3">Business Hours</h3>
                <p className="text-slate-600 text-sm">Monday – Friday: 08:00 – 17:00</p>
                <p className="text-slate-600 text-sm">Saturday – Sunday: Closed</p>
              </div>
            </div>
            <ContactFormClient />
          </div>
        </div>
      </section>
    </div>
  )
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: string
  label: string
  value: string
  href?: string
}) {
  const Icons: Record<string, React.ComponentType<{ className?: string }>> = {
    mail: Mail,
    phone: Phone,
    "map-pin": MapPin,
  }
  const Icon = Icons[icon] || Icons["map-pin"]

  return (
    <div className="flex items-start gap-3">
      <div className="h-8 w-8 rounded-lg bg-light flex items-center justify-center text-forest shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        {href ? (
          <a href={href} className="text-slate-600 hover:text-forest transition-colors">
            {value}
          </a>
        ) : (
          <span className="text-slate-600">{value}</span>
        )}
        <p className="text-xs text-slate-400">{label}</p>
      </div>
    </div>
  )
}
