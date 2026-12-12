import { Metadata } from "next"
import { HeroSection } from "@/components/sections/hero"
import { ServiceOverviewSection } from "@/components/sections/service-overview"
import { WhyUsSection } from "@/components/sections/why-us"
import { IndustriesSection } from "@/components/sections/industries"
import { CTASection } from "@/components/sections/cta"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Home | ${BRAND.name}`,
  description: `${BRAND.tagline} Professional occupational health, safety and environmental consulting services for organisations committed to protecting people and preserving environments.`,
  openGraph: {
    title: `Home | ${BRAND.name}`,
    description: `${BRAND.tagline} Professional occupational health, safety and environmental consulting services.`,
    type: "website",
    url: "/",
  },
}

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
