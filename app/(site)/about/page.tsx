import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CtaBand } from "@/components/site/cta-band"
import { PageHero } from "@/components/site/page-hero"
import { CheckList, Section, SectionHeading } from "@/components/site/section"
import { pageMetadata } from "@/lib/metadata"
import { SERVICE_LIST } from "@/lib/site-content"

export const metadata = pageMetadata(
  "About Us",
  "EnviroShield Consulting is a professional consultancy in environmental health, occupational health and safety, and training. Read about our vision, values and founder.",
  "/about",
)

const VALUES = [
  { title: "Professional integrity", description: "Acting honestly, ethically and transparently." },
  {
    title: "Competence",
    description:
      "Accepting assignments only where the required knowledge, skills, experience and authority are in place.",
  },
  { title: "Prevention", description: "Prioritising proactive hazard identification and risk reduction." },
  { title: "Quality", description: "Producing clear, accurate, practical and well-supported deliverables." },
  { title: "Client partnership", description: "Understanding client operations and developing workable solutions." },
  {
    title: "Environmental responsibility",
    description: "Supporting the protection of human health and the environment.",
  },
]

const COMPETENCIES = [
  {
    title: "Management systems",
    items: [
      "ISO 45001:2018 Occupational Health and Safety Management Systems",
      "ISO 14001:2015 Environmental Management Systems Awareness",
    ],
  },
  {
    title: "Risk and workplace health",
    items: [
      "Hazard Identification and Risk Assessment (HIRA)",
      "COSHH Risk Assessment",
      "Local Exhaust Ventilation (LEV)",
      "Personal Protective Equipment (PPE)",
    ],
  },
  {
    title: "Practical and public health",
    items: [
      "Basic Fire Fighting & Basic First Aid",
      "Meat Inspection and Dairy Standards",
      "Government Vehicle Driving Competency (Dept. of Transport and Community Safety)",
    ],
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" breadcrumbs={[{ label: "About Us", href: "/about" }]}>
        <p>
          EnviroShield Consulting is a professional consultancy specialising in Environmental Health, Occupational
          Health and Safety (OHS), and training and capacity building. The business supports organisations in
          identifying environmental and occupational hazards, understanding applicable legal and other requirements,
          improving workplace conditions, strengthening risk management practices and promoting healthier, safer and
          more sustainable operations.
        </p>
        <p>
          The consultancy delivers practical, evidence-informed and client-focused services through assessments,
          inspections, compliance support, documentation, advisory services and workplace learning interventions. Its
          services are tailored to the size, activities, risk profile and operational needs of each client.
        </p>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="border-t-4 border-brand pt-7">
            <h2 className="text-3xl font-semibold tracking-tight text-navy">Our Vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              To become a trusted and recognised consultancy delivering excellence in Environmental Health, Occupational
              Health and Safety, and workplace capacity building, while contributing to healthier communities, safer
              workplaces and environmentally responsible organisations.
            </p>
          </div>
          <div className="border-t-4 border-navy pt-7">
            <h2 className="text-3xl font-semibold tracking-tight text-navy">Our Mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              To provide accessible, professional and evidence-informed Environmental Health and OHS solutions that help
              organisations identify and manage risks, improve compliance with applicable requirements, protect
              employees and communities, and adopt responsible operational practices.
            </p>
          </div>
        </div>
        <div className="mt-14 rounded bg-brand-tint p-7 lg:mt-16 lg:grid lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-12 lg:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-navy">Our Commitment</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-700 lg:mt-0">
            We work alongside our clients to identify risk, implement effective controls, and build sustainable systems
            that support regulatory compliance and continual improvement.
          </p>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading title="Our Core Values" />
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((value) => (
            <div key={value.title} className="border-t border-slate-300 pt-5">
              <dt className="text-xl font-semibold text-navy">{value.title}</dt>
              <dd className="mt-2 leading-relaxed text-slate-600">{value.description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SectionHeading
          title="Practice Areas"
          intro="Three core divisions, each supporting safer workplaces and healthier environments."
        />
        <ul className="grid gap-6 lg:grid-cols-3">
          {SERVICE_LIST.map((service) => (
            <li key={service.id}>
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded border border-slate-200 p-7 transition-colors hover:border-brand"
              >
                <h3 className="text-xl font-semibold text-navy">{service.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate-600">{service.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand">
                  View service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="founder" tone="mist">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded bg-slate-200">
            <Image
              src="/IMG-20261212-WA0025%20(1).png"
              alt="Ndzalo Morgan Mavunda, Founder and Director, in a grey checked suit"
              fill
              sizes="(min-width: 1024px) 416px, (min-width: 480px) 448px, 100vw"
              className="object-cover object-[50%_18%]"
            />
          </div>
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-navy lg:text-4xl">
              Ndzalo Morgan Mavunda
            </h2>
            <p className="mt-2 text-xl font-medium text-brand">Founder &amp; Director</p>
            <p className="mt-1 text-slate-600">Environmental Health, Occupational Health &amp; Safety</p>
            <div className="mt-7 max-w-prose space-y-5 text-lg leading-relaxed text-slate-700">
              <p>
                Ndzalo Morgan Mavunda is the Founder and Director of NM EnviroShield Consulting (Pty) Ltd, bringing
                together professional experience in Environmental Health, Occupational Health and Safety (OHS), public
                health, research and professional education.
              </p>
              <p>
                He holds a Bachelor&rsquo;s degree in Environmental Health from the University of Johannesburg and is
                currently pursuing a Master of Health Sciences in Environmental Health. His professional experience spans public
                health practice within the Limpopo Department of Health&rsquo;s Malaria Control Programme, as well as
                higher education, where he currently serves as an Occupational Health and Safety Assistant Lecturer and
                Laboratory Instructor at the University of Johannesburg.
              </p>
            </div>
            <figure className="mt-8 border-l-4 border-brand pl-6">
              <blockquote className="max-w-prose text-xl leading-relaxed text-navy">
                &ldquo;To contribute to healthier communities, safer workplaces and environmentally responsible
                organisations through professional excellence and sustainable practices.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-slate-600">Our Founder&rsquo;s Vision</figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-14 border-t border-slate-300 pt-10 lg:mt-20">
          <h3 className="text-2xl font-semibold tracking-tight text-navy">Professional Competencies &amp; Training</h3>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {COMPETENCIES.map((group) => (
              <div key={group.title}>
                <h4 className="mb-4 font-semibold text-navy">{group.title}</h4>
                <CheckList items={group.items} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        heading="Talk to us about your workplace"
        body="Tell us what you need and we will discuss how we can help."
      />
    </>
  )
}
