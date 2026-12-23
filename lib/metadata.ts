import type { Metadata } from "next"
import { BRAND } from "@/lib/constants"
import { SITE_NAME } from "@/lib/seo"

/**
 * The social preview images, named on purpose: a page that sets its own
 * openGraph or twitter object does not inherit app/opengraph-image.png or
 * app/twitter-image.png, even without an images property.
 */
const SHARE_IMAGE_ALT = "N.M. EnviroShield Consulting logo with the tagline Protecting people. Preserving environments."
const OPEN_GRAPH_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, type: "image/png", alt: SHARE_IMAGE_ALT }
const TWITTER_IMAGE = { url: "/twitter-image.png", width: 1200, height: 630, type: "image/png", alt: SHARE_IMAGE_ALT }

/**
 * Title, description, canonical URL and social preview for a page. `path` is
 * the page's own address, such as "/about".
 */
export function pageMetadata(title: string, description: string, path: string, fullTitle = `${title} | ${BRAND.name}`): Metadata {
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_ZA",
      url: path,
      images: [OPEN_GRAPH_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [TWITTER_IMAGE],
    },
  }
}
