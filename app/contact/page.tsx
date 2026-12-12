import type { Metadata } from "next"
import * as React from "react"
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
    mail: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    phone: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 011 1.748l-.848 1.485a4 4 0 00-1.134 1.134l-1.485.848a1 1 0 01-1.748 1v3.28a2 2 0 01-2 2h-1v3.414a2 2 0 01-2 2H7.258a1 1 0 01-.707-.293l-1.414-1.414A1 1 0 015 12.286V8.714a2 2 0 012-2z" /></svg>,
    "map-pin": () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>,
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
