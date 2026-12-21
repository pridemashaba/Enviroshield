import { ServiceDetail } from "@/components/site/service-detail"
import { pageMetadata } from "@/lib/metadata"
import { SERVICE_CONTENT } from "@/lib/site-content"

const service = SERVICE_CONTENT["environmental-health"]

export const metadata = pageMetadata(
  service.title,
  "Environmental health assessments, hygiene and sanitation, waste management and monitoring support for workplaces, facilities and communities.",
  service.href,
)

export default function ServicePage() {
  return <ServiceDetail id={service.id} />
}
