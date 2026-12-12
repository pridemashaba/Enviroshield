"use client"

import Link from "next/link"
import Image from "next/image"
import { Mail, Phone } from "lucide-react"
import { BRAND } from "@/lib/constants"

const COMPANY_EMAIL = "nmenviroshieldconsulting@gmail.com"
const COMPANY_PHONE = "081 856 0834 / 062 097 2336"

interface FooterProps {
  currentYear: number
}

export function Footer({ currentYear }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-deep text-slate-300">
      <div className="px-6 pt-10 pb-8 sm:px-8 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Image
                src="/N.M.%20ENVIROSHIELD%20CONSULTING%20(Pty)%20Ltd%20Logo-06.png"
                alt={`${BRAND.name} logo`}
                width={160}
                height={80}
                className="h-20 w-auto"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              {BRAND.tagline} We deliver professional occupational health,
              safety and environmental consulting services to organisations
              committed to protecting people and preserving environments.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight uppercase mb-4">Services</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link href="/services/occupational-health-safety" className="hover:text-gold transition-colors">
                  Occupational Health &amp; Safety
                </Link>
              </li>
              <li>
                <Link href="/services/environmental-health" className="hover:text-gold transition-colors">
                  Environmental Health
                </Link>
              </li>
              <li>
                <Link href="/services/training-capacity-building" className="hover:text-gold transition-colors">
                  Training &amp; Capacity Building
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight uppercase mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-gold transition-colors">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/approach" className="hover:text-gold transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/business-model" className="hover:text-gold transition-colors">
                  Business Model &amp; Engagement
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight uppercase mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <Phone className="mt-1 h-4 w-4 text-gold" />
                <a href="tel:0818560834" className="hover:text-gold transition-colors">
                  {COMPANY_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="mt-1 h-4 w-4 text-gold" />
                <a href="mailto:nmenviroshieldconsulting@gmail.com" className="hover:text-gold transition-colors">
                  {COMPANY_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <Link href="/request-quote" className="hover:text-gold transition-colors">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
