import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/header"
import FooterWrapper from "@/components/layout/footer-wrapper"
import { BRAND } from "@/lib/constants"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })

export const metadata: Metadata = {
  title: BRAND.name,
  description: `${BRAND.tagline} Professional occupational health, safety and environmental consulting services.`,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://enviroshield.co.za"),
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    siteName: BRAND.name,
    title: BRAND.name,
    description: `${BRAND.tagline} Professional occupational health, safety and environmental consulting services.`,
    type: "website",
    url: "/",
    images: [
      {
        url: "/favicon.svg",
        width: 32,
        height: 32,
        alt: BRAND.name,
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${geist.variable} h-full antialiased bg-off-white text-slate-900`}>
        <Header />
        <main>{children}</main>
        <FooterWrapper />
      </body>
    </html>
  )
}
