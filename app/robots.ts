import type { MetadataRoute } from "next"
import { absoluteUrl } from "@/lib/seo"

/**
 * https://www.nmenviroshield.co.za/robots.txt
 *
 * Every page on the site is public, so nothing is blocked. Do not block
 * /_next/: it holds the CSS, JavaScript and images Google needs to render pages.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}
