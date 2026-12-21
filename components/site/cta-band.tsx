import { ButtonLink } from "@/components/site/button-link"
import { Container } from "@/components/site/section"

export function CtaBand({
  heading,
  body,
  label = "Request a Quote",
  href = "/request-quote",
}: {
  heading: string
  body: string
  label?: string
  href?: string
}) {
  return (
    <section className="on-dark bg-forest py-14 text-white lg:py-20">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-semibold tracking-tight">{heading}</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-200">{body}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink href={href} variant="light">
            {label}
          </ButtonLink>
          <ButtonLink href="/contact" variant="outlineLight">
            Contact Us
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
