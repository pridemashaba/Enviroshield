import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { CookieNotice } from "@/components/site/cookie-notice"
import { JsonLd } from "@/components/site/json-ld"
import { BRAND } from "@/lib/constants"
import { SITE_NAME, SITE_URL, siteJsonLd } from "@/lib/seo"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })

const description = `${BRAND.tagline} Professional occupational health, safety and environmental consulting services.`

/**
 * Defaults for every page. Each page sets its own title, description and
 * canonical URL. The site icon and the social preview image come from
 * app/icon.png, app/apple-icon.png, app/opengraph-image.png and
 * app/twitter-image.png. No canonical URL is set here, so pages without one
 * (such as the 404 page) do not inherit the homepage's.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: BRAND.name,
  description,
  applicationName: SITE_NAME,
  openGraph: {
    siteName: SITE_NAME,
    title: BRAND.name,
    description,
    type: "website",
    locale: "en_ZA",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND.name,
    description,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-ZA" className="h-full">
      <body className={`${geist.variable} h-full antialiased bg-off-white text-slate-900`}>
        <JsonLd data={siteJsonLd()} />
        {children}
        <CookieNotice />
      </body>
    </html>
  )
}
