import Image from "next/image"
import Link from "next/link"
import { Mail, Phone } from "lucide-react"
import { Container } from "@/components/site/section"
import { BRAND, COMPANY_CONTACT, NAV_LINKS } from "@/lib/constants"
import { PHONE_NUMBERS, SERVICE_LIST } from "@/lib/site-content"

const COMPANY_PATHS = ["/about", "/industries", "/approach", "/business-model"]
const COMPANY_LINKS = NAV_LINKS.filter((link) => COMPANY_PATHS.includes(link.href))
const SERVICE_LINKS = SERVICE_LIST.map((service) => ({ href: service.href, label: service.title }))

const linkClass =
  "inline-block py-1.5 text-slate-300 underline-offset-4 transition-colors hover:text-gold hover:underline"

export function SiteFooter() {
  return (
    <footer className="on-dark border-t border-slate-200 bg-deep text-sm text-slate-300">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Image
              src="/enviroshield-logo-white.png"
              alt={BRAND.name}
              width={137}
              height={112}
              className="h-28 w-auto"
            />
            <p className="mt-6 max-w-xs leading-relaxed">
              Professional occupational health, safety and environmental consulting services.
            </p>
          </div>
          <FooterColumn title="Services" links={SERVICE_LINKS} />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
          <div>
            <h2 className="text-base font-semibold text-white">Contact</h2>
            <ul className="mt-3 space-y-1">
              {PHONE_NUMBERS.map((phone) => (
                <li key={phone.href} className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a href={phone.href} className={linkClass}>
                    {phone.display}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <Mail className="mt-2 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${COMPANY_CONTACT.email}`} className={`${linkClass} min-w-0 wrap-anywhere`}>
                  {COMPANY_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {BRAND.name} All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6">
            <Link href="/request-quote" className={linkClass}>
              Request a Quote
            </Link>
            <Link href="/contact" className={linkClass}>
              Contact Us
            </Link>
            <Link href="/cookie-policy" className={linkClass}>
              Cookie Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: readonly { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-base font-semibold text-white">{title}</h2>
      <ul className="mt-3 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
