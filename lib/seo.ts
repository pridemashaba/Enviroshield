import { BRAND, COMPANY_CONTACT } from "@/lib/constants"

/**
 * The address search engines should index. Vercel serves the site here and
 * permanently redirects https://nmenviroshield.co.za to it, so canonical URLs,
 * the sitemap and the redirect all agree.
 *
 * To make the address without "www" the main one instead, change this value
 * AND, in Vercel (Project → Settings → Domains), make nmenviroshield.co.za the
 * primary domain and set www.nmenviroshield.co.za to redirect to it. Changing
 * only one of the two sends search engines conflicting signals.
 */
export const SITE_URL = "https://www.nmenviroshield.co.za"

export const SITE_NAME = "N.M. EnviroShield Consulting"

export function absoluteUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

/**
 * Every public page, with the date its content last changed (YYYY-MM-DD).
 * This list feeds sitemap.xml. When you add a page, add it here; when you
 * change a page's content, update its date.
 */
export const PUBLIC_PAGES: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: "2026-12-22" },
  { path: "/about", lastModified: "2026-12-22" },
  { path: "/services", lastModified: "2026-12-22" },
  { path: "/services/occupational-health-safety", lastModified: "2026-12-22" },
  { path: "/services/environmental-health", lastModified: "2026-12-22" },
  { path: "/services/training-capacity-building", lastModified: "2026-12-22" },
  { path: "/industries", lastModified: "2026-12-22" },
  { path: "/approach", lastModified: "2026-12-22" },
  { path: "/business-model", lastModified: "2026-12-22" },
  { path: "/request-quote", lastModified: "2026-12-22" },
  { path: "/contact", lastModified: "2026-12-22" },
  { path: "/cookie-policy", lastModified: "2026-12-22" },
]

/** "081 856 0834 / 062 097 2336" → ["+27-81-856-0834", "+27-62-097-2336"] */
function internationalPhones(phones: string): string[] {
  return phones
    .split("/")
    .map((phone) => phone.replace(/\D/g, ""))
    .filter((digits) => digits.length === 10 && digits.startsWith("0"))
    .map((digits) => `+27-${digits.slice(1, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`)
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

/**
 * Organization and WebSite structured data, shown on every page. It uses only
 * details published on the site. There is no LocalBusiness entry because the
 * business has not published a street address, which Google requires for one.
 */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: BRAND.name,
        alternateName: [SITE_NAME, "NM EnviroShield Consulting", "EnviroShield Consulting"],
        legalName: "N.M. EnviroShield Consulting (Pty) Ltd",
        url: absoluteUrl("/"),
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/icon.png"),
          width: 512,
          height: 512,
        },
        image: absoluteUrl("/opengraph-image.png"),
        slogan: BRAND.tagline,
        description:
          "Professional consultancy in occupational health and safety, environmental health, and training and capacity building.",
        email: COMPANY_CONTACT.email,
        telephone: internationalPhones(COMPANY_CONTACT.phone)[0],
        contactPoint: internationalPhones(COMPANY_CONTACT.phone).map((telephone) => ({
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone,
          email: COMPANY_CONTACT.email,
          availableLanguage: "English",
        })),
        founder: {
          "@type": "Person",
          name: "Ndzalo Morgan Mavunda",
          jobTitle: "Founder and Director",
        },
        knowsAbout: [
          "Occupational health and safety",
          "Environmental health",
          "Occupational hygiene",
          "Health and safety training",
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: absoluteUrl("/"),
        name: SITE_NAME,
        alternateName: BRAND.name,
        inLanguage: "en-ZA",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  }
}

export function breadcrumbJsonLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  }
}

export function serviceJsonLd(service: {
  title: string
  href: string
  summary: string
  image: { src: string }
  categories: { title: string }[]
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(service.href)}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    url: absoluteUrl(service.href),
    image: absoluteUrl(service.image.src),
    provider: { "@id": ORGANIZATION_ID },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} services`,
      itemListElement: service.categories.map((category) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: category.title },
      })),
    },
  }
}
