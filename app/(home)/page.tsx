import { Metadata } from "next"
import { HeroSection } from "@/components/sections/hero"
import { ServiceOverviewSection } from "@/components/sections/service-overview"
import { WhyUsSection } from "@/components/sections/why-us"
import { IndustriesSection } from "@/components/sections/industries"
import { CTASection } from "@/components/sections/cta"
import { pageMetadata } from "@/lib/metadata"
import { SITE_NAME } from "@/lib/seo"

export const metadata: Metadata = pageMetadata(
  "Home",
  "Occupational health and safety, environmental health and training consulting to help organisations protect people, stay compliant and preserve environments.",
  "/",
  `${SITE_NAME} | Health, Safety & Environment`,
)

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceOverviewSection />
      <WhyUsSection />
      <IndustriesSection />
      <CTASection />
    </>
  )
}
