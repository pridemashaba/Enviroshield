"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { BRAND } from "@/lib/constants"

export function HeroSection() {
  return (
    <section className="relative bg-deep text-white min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden">

      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-deep/95 to-deep/70"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-12 py-12 text-center">

        {/* Large hero logo */}
        <div className="relative w-full flex items-center justify-center mb-8 md:mb-10">
          <Image
            src="/N.M.%20ENVIROSHIELD%20CONSULTING%20(Pty)%20Ltd%20Logo-06.png"
            alt={`${BRAND.name} logo`}
            width={1200}
            height={600}
            priority
            className="
              w-full
              max-w-[750px]
              md:max-w-[850px]
              lg:max-w-[950px]
              h-auto
              max-h-[58vh]
              object-contain
              drop-shadow-2xl
            "
          />
        </div>

        {/* Tagline */}
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-light/90 max-w-3xl mx-auto mb-10 leading-relaxed">
          {BRAND.tagline}
        </p>

        {/* Call to action */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">

          <Link href="/request-quote">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gold text-deep font-bold hover:bg-deep hover:text-white px-10 py-4"
            >
              Request a Quote
            </Button>
          </Link>

          <Link
            href="/about"
            className="flex items-center justify-center border border-light/30 hover:bg-light/10 text-light px-8 py-4 rounded-xl text-sm font-semibold transition-colors"
          >
            Learn More
          </Link>

        </div>
      </div>
    </section>
  )
}
