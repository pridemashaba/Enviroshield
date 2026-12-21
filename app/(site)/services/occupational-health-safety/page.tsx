import { ServiceDetail } from "@/components/site/service-detail"
import { pageMetadata } from "@/lib/metadata"
import { SERVICE_CONTENT } from "@/lib/site-content"

const service = SERVICE_CONTENT["occupational-health-safety"]

export const metadata = pageMetadata(
  service.title,
  "Workplace inspections, risk assessments, compliance support, safety documentation and awareness programmes that protect workers and support compliance.",
  service.href,
)

export default function ServicePage() {
  return <ServiceDetail id={service.id} />
}
