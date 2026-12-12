"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-20 bg-forest">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="text-center md:text-left md:flex md:items-center md:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to discuss your project?</h2>
            <p className="text-light/90 text-lg">
              Request a professional quote for occupational health, safety or
              environmental consulting services.
            </p>
          </div>
          <div className="mt-8 md:mt-0">
            <Link href="/request-quote">
              <Button className="bg-gold text-deep hover:bg-deep hover:text-white font-semibold px-8 py-3">
                Request a Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
