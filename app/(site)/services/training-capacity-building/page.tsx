import { ServiceDetail } from "@/components/site/service-detail"
import { pageMetadata } from "@/lib/metadata"
import { SERVICE_CONTENT } from "@/lib/site-content"

const service = SERVICE_CONTENT["training-capacity-building"]

export const metadata = pageMetadata(
  service.title,
  "Health, safety and environmental training, risk assessment workshops and awareness sessions, delivered on site or virtually.",
  service.href,
)

export default function ServicePage() {
  return <ServiceDetail id={service.id} />
}
