import { Metadata } from "next"
import Image from "next/image"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { BRAND } from "@/lib/constants"

export const metadata: Metadata = {
  title: `About Us | ${BRAND.name}`,
  description: `Learn about ${BRAND.name}, ${BRAND.tagline.toLowerCase()}. Our mission, values and commitment to occupational health, safety and environmental consulting.`,
  openGraph: {
    title: `About Us | ${BRAND.name}`,
    description: `Learn about ${BRAND.name}, ${BRAND.tagline.toLowerCase()}.`,
    type: "website",
    url: "/about",
  },
}

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }]} />
          <div className="mt-6 text-center">
            <h1 className="text-4xl font-bold text-deep tracking-tight mb-4">About Us</h1>
            <div className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto space-y-4">
              <p>
                EnviroShield Consulting is a professional consultancy
                specialising in Environmental Health, Occupational Health and
                Safety (OHS), and training and capacity building. The business
                supports organisations in identifying environmental and
                occupational hazards, understanding applicable legal and other
                requirements, improving workplace conditions, strengthening risk
                management practices and promoting healthier, safer and more
                sustainable operations.
              </p>
              <p>
                The consultancy delivers practical, evidence-informed
                and client-focused services through assessments, inspections,
                compliance support, documentation, advisory services and
                workplace learning interventions. Its services are tailored
                to the size, activities, risk profile and operational needs of
                each client.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-deep tracking-tight">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed">
                To become a trusted and recognised consultancy delivering
                excellence in Environmental Health, Occupational Health and
                Safety, and workplace capacity building, while contributing to
                healthier communities, safer workplaces and environmentally
                responsible organisations.
              </p>
              <h2 className="text-3xl font-bold text-deep tracking-tight mt-8">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To provide accessible, professional and evidence-informed
                Environmental Health and OHS solutions that help organisations
                identify and manage risks, improve compliance with applicable
                requirements, protect employees and communities, and adopt
                responsible operational practices.
              </p>
              <h2 className="text-3xl font-bold text-deep tracking-tight mt-8">Our Commitment</h2>
              <p className="text-slate-600 leading-relaxed">
                We work alongside our clients to identify risk, implement
                effective controls, and build sustainable systems that support
                regulatory compliance and continual improvement.
              </p>
            </div>
            <div className="p-8 rounded-lg border border-slate-200 bg-white shadow-sm">
              <h3 className="text-lg font-semibold text-deep mb-4">Practice Areas</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 rounded-full bg-light text-forest flex items-center justify-center text-xs font-semibold">1</span>
                  <span className="text-slate-600 leading-relaxed">Occupational health and safety consulting</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 rounded-full bg-light text-forest flex items-center justify-center text-xs font-semibold">2</span>
                  <span className="text-slate-600 leading-relaxed">Environmental health and hygiene services</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 rounded-full bg-light text-forest flex items-center justify-center text-xs font-semibold">3</span>
                  <span className="text-slate-600 leading-relaxed">Training and capacity-building programmes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-deep tracking-tight mb-3">Our Service Divisions</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We provide integrated consulting across three core divisions,
              each supporting safer workplaces and healthier environments.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Occupational Health & Safety",
                desc: "Workplace inspections, risk assessments, compliance support and safety documentation.",
              },
              {
                title: "Environmental Health",
                desc: "Environmental health assessments, hygiene, sanitation and waste management.",
              },
              {
                title: "Training & Capacity Building",
                desc: "Workshops, awareness sessions and capability development for organisations.",
              },
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-lg border border-slate-200 bg-white hover:border-forest transition-colors">
                <h3 className="text-xl font-semibold text-deep mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2 className="text-3xl font-bold text-deep tracking-tight text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Professionalism",
                desc: "High standards of consulting practice and client service.",
              },
              {
                title: "Integrity",
                desc: "Honest, independent advice grounded in regulatory requirements.",
              },
              {
                title: "People First",
                desc: "Protecting the health and safety of every worker.",
              },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-lg border border-slate-200 bg-white">
                <h3 className="text-lg font-semibold text-deep mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="relative">
              <Image
                src="/IMG-20261212-WA0025%20(1).png"
                alt="Ndzalo Morgan Mavunda, Founder and Director"
                width={736}
                height={1280}
                className="relative aspect-[3/4] w-full rounded-2xl object-cover object-top drop-shadow-2xl border-4 border-forest"
                priority
              />
              <div className="absolute -bottom-4 -left-4 flex items-center gap-2 bg-white border border-forest rounded-full px-4 py-2 shadow-lg">
                <span className="h-2 w-2 rounded-full bg-forest" />
                <span className="text-sm font-medium text-deep">Founder &amp; Director</span>
              </div>
            </div>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light text-forest text-xs font-semibold tracking-wider uppercase mb-2">
                Founder &amp; Director Profile
              </div>
              <h2 className="text-4xl font-bold text-deep tracking-tight mb-2">
                Ndzalo Morgan Mavunda
              </h2>
              <p className="text-lg text-forest font-medium mb-6">Founder &amp; Director</p>
              <p className="text-sm text-gold font-semibold mb-2 uppercase tracking-wider">
                Environmental Health &nbsp;|&nbsp; Occupational Health &amp; Safety
              </p>

              <div className="space-y-5">
                <div>
                  <p className="text-slate-600 leading-relaxed">
                    Ndzalo Morgan Mavunda is the Founder and Director of NM
                    EnviroShield Consulting (Pty) Ltd, bringing together
                    professional experience in Environmental Health, Occupational
                    Health and Safety (OHS), public health, research and
                    professional education.
                  </p>
                </div>
                <div>
                  <p className="text-slate-600 leading-relaxed">
                    He holds a Bachelor&rsquo;s degree in Environmental Health
                    from the University of Johannesburg and is currently
                    pursuing a Master of Science in Environmental Health. His
                    professional experience spans public health practice within
                    the Limpopo Department of Health&rsquo;s Malaria Control
                    Programme, as well as higher education, where he currently
                    serves as an Occupational Health and Safety Assistant
                    Lecturer and Laboratory Instructor at the University of
                    Johannesburg.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-lg border border-slate-200 bg-off-white">
                <h3 className="text-lg font-semibold text-deep mb-4">Professional Competencies &amp; Training</h3>
                <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <li className="flex gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full bg-light text-forest flex items-center justify-center text-xs font-bold">✓</span>
                    <span>ISO 45001:2018 Occupational Health and Safety Management Systems</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full bg-light text-forest flex items-center justify-center text-xs font-bold">✓</span>
                    <span>ISO 14001:2015 Environmental Management Systems Awareness</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full bg-light text-forest flex items-center justify-center text-xs font-bold">✓</span>
                    <span>Hazard Identification and Risk Assessment (HIRA)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full bg-light text-forest flex items-center justify-center text-xs font-bold">✓</span>
                    <span>COSHH Risk Assessment</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full bg-light text-forest flex items-center justify-center text-xs font-bold">✓</span>
                    <span>Local Exhaust Ventilation (LEV)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full bg-light text-forest flex items-center justify-center text-xs font-bold">✓</span>
                    <span>Personal Protective Equipment (PPE)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full bg-light text-forest flex items-center justify-center text-xs font-bold">✓</span>
                    <span>Basic Fire Fighting &amp; Basic First Aid</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full bg-light text-forest flex items-center justify-center text-xs font-bold">✓</span>
                    <span>Meat Inspection and Dairy Standards</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full bg-light text-forest flex items-center justify-center text-xs font-bold">✓</span>
                    <span>Government Vehicle Driving Competency (Dept. of Transport and Community Safety)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-forest rounded-2xl p-8 text-white">
                <p className="text-sm font-semibold text-gold uppercase tracking-wider mb-3">Our Founder&rsquo;s Vision</p>
                <p className="text-lg font-light text-light leading-relaxed mb-6 italic">
                  &ldquo;To contribute to healthier communities, safer workplaces
                  and environmentally responsible organisations through
                  professional excellence and sustainable practices.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
