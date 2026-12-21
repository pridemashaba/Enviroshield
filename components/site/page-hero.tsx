import Image from "next/image"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { PhotoCredit } from "@/components/site/photo-credit"
import { Container } from "@/components/site/section"
import type { PageImage } from "@/lib/site-content"
import { cn } from "@/lib/utils"

export function PageHero({
  title,
  breadcrumbs,
  image,
  actions,
  children,
}: {
  title: string
  breadcrumbs: { label: string; href: string }[]
  image?: PageImage
  actions?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="on-dark border-b-4 border-brand bg-forest text-white">
      <Container className={cn(image && "lg:grid lg:grid-cols-2 lg:gap-14")}>
        <div className={cn("py-10 lg:py-16", !image && "max-w-4xl")}>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, ...breadcrumbs]} />
          <h1 className="mt-8 text-balance text-4xl font-semibold tracking-tight lg:text-5xl">{title}</h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-200">{children}</div>
          {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
        </div>
        {image && (
          <div className="relative -mx-5 aspect-[16/9] sm:-mx-8 lg:mx-0 lg:aspect-auto lg:min-h-full">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            {image.credit && <PhotoCredit credit={image.credit} />}
          </div>
        )}
      </Container>
    </section>
  )
}
