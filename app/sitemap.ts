import type { MetadataRoute } from "next"
import { PUBLIC_PAGES, absoluteUrl } from "@/lib/seo"

/**
 * https://www.nmenviroshield.co.za/sitemap.xml
 *
 * Lists every public page at its canonical address with the date its content
 * last changed (see PUBLIC_PAGES in lib/seo.ts). The dates are fixed values,
 * not the time of the request, so the file is built once at deploy time and
 * does not tell search engines that every page changes every day.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.lastModified,
  }))
}
