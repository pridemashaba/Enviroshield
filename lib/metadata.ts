import type { Metadata } from "next"
import { BRAND } from "@/lib/constants"

/** Page-specific title, description and social preview for an internal page. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${BRAND.name}`
  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      siteName: BRAND.name,
      type: "website",
      url: path,
    },
  }
}
