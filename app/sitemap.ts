import { MetadataRoute } from "next"

const baseUrl = "https://enviroshield.co.za"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/services/occupational-health-safety",
    "/services/environmental-health",
    "/services/training-capacity-building",
    "/industries",
    "/approach",
    "/business-model",
    "/request-quote",
    "/contact",
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }))
}
