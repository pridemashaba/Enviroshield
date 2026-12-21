/** Content shared between the internal pages. The homepage uses lib/constants.ts. */

export type ServiceId =
  | "occupational-health-safety"
  | "environmental-health"
  | "training-capacity-building"

export interface PhotoCredit {
  author: string
  sourceUrl: string
  license: string
  licenseUrl: string
}

export interface PageImage {
  src: string
  alt: string
  /** Shown on the photo when its licence requires attribution. */
  credit?: PhotoCredit
}

export interface ServiceContent {
  id: ServiceId
  title: string
  href: string
  image: PageImage
  summary: string
  intro: string
  categoriesHeading: string
  categories: { title: string; description: string; value?: string; topics?: string[] }[]
  includes: string[]
  benefits: string[]
  faqs: { question: string; answer: string }[]
  cta: { heading: string; body: string; label: string }
}

export const SERVICE_CONTENT: Record<ServiceId, ServiceContent> = {
  "occupational-health-safety": {
    id: "occupational-health-safety",
    title: "Occupational Health & Safety",
    href: "/services/occupational-health-safety",
    image: {
      src: "/images/service-ohs-dam-construction-team.jpg",
      alt: "Construction team in hard hats, reflective overalls and gloves building a stone wall at a dam site, watched by a supervisor",
      credit: {
        author: "Shahir Chundra",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Dam_construction.jpg",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      },
    },
    summary:
      "Workplace inspections, risk assessments, compliance support, safety documentation and awareness programmes designed to protect workers and meet regulatory obligations.",
    intro:
      "Organisations have a duty of care to their workers. We help you identify risk, meet compliance obligations and create safer working environments, with practical recommendations suited to how your workplace operates.",
    categoriesHeading: "Occupational health and safety services",
    categories: [
      {
        title: "Workplace Inspections",
        description:
          "Systematic workplace inspections to identify hazards, assess working conditions and verify that safety controls are in place and functioning effectively.",
        value:
          "Early hazard detection, reduced incident risk and demonstrable due diligence for management and regulators.",
      },
      {
        title: "Risk Assessments",
        description:
          "Formal risk assessments covering tasks, processes and environments, with documented hazard identification, risk rating and control recommendations aligned to recognised methodologies.",
        value: "A clear understanding of workplace risks and a prioritised plan for eliminating or reducing them.",
      },
      {
        title: "Compliance Support",
        description:
          "Guidance on occupational health and safety regulatory obligations, helping organisations understand and meet applicable requirements for their industry and operations.",
        value:
          "Reduced risk of non-compliance, penalties and operational disruption through proactive regulatory alignment.",
      },
      {
        title: "Safety Documentation",
        description:
          "Development of safety policies, procedures, safe work method statements, registers and other documentation required to support a compliant safety management system.",
        value:
          "Consistent, auditable safety documentation that supports worker safety and regulatory inspection readiness.",
      },
      {
        title: "Safety Awareness Programmes",
        description:
          "Awareness sessions and communications designed to build safety consciousness among workers, supervisors and management across all levels of the organisation.",
        value: "Improved safety culture, worker engagement and day-to-day safe work practices.",
      },
    ],
    includes: [
      "Hazard identification and review of working conditions",
      "Documented risk rating and control recommendations",
      "Guidance on applicable health and safety requirements",
      "Policies, procedures, safe work method statements and registers",
      "Awareness sessions for workers, supervisors and management",
    ],
    benefits: [
      "Earlier detection of workplace hazards",
      "A prioritised plan for reducing risk",
      "Better readiness for regulatory inspections",
      "Stronger day-to-day safe work practices",
    ],
    faqs: [
      {
        question: "Can we request a single service, such as one risk assessment?",
        answer:
          "Yes. Engagements are scoped to your needs and can range from a single assessment to a broader programme that combines inspections, documentation and awareness sessions.",
      },
      {
        question: "Does using a consultant transfer our legal responsibilities?",
        answer:
          "No. The employer remains responsible for health and safety in the workplace. Our role is to help you understand the applicable requirements and put practical measures in place to meet them.",
      },
      {
        question: "What information should we have ready?",
        answer:
          "A short description of your site, the work carried out, the number of people involved and any specific concerns is enough to start. Existing policies, registers or assessment reports are helpful if you have them.",
      },
    ],
    cta: {
      heading: "Prioritise workplace safety",
      body: "Tell us about your workplace and we will discuss a practical scope of work with you.",
      label: "Request a Safety Consultation",
    },
  },
  "environmental-health": {
    id: "environmental-health",
    title: "Environmental Health",
    href: "/services/environmental-health",
    image: {
      src: "/images/service-environmental-health-greywater-sampling.jpg",
      alt: "Environmental health researcher in protective gloves pouring a household greywater sample into a sample bottle",
      credit: {
        author: "Laura Kraft / SuSanA Secretariat",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Greywater_sampling_peri_urban_areas_Nukuru_(4634602601).jpg",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      },
    },
    summary:
      "Environmental health assessments, hygiene, sanitation and waste management services that safeguard communities and natural environments.",
    intro:
      "Environmental health is about protecting people and the natural environments in which they live and work, as well as meeting compliance obligations. Our services support healthier, more sustainable operations.",
    categoriesHeading: "Environmental health services",
    categories: [
      {
        title: "Environmental Health Assessments",
        description:
          "Assessments of environmental health factors affecting workplaces, facilities and surrounding communities, including identification of hazards and recommendations for improvement.",
        value:
          "Clear insight into environmental health risks and practical steps to protect workers, communities and the environment.",
      },
      {
        title: "Hygiene & Sanitation",
        description:
          "Hygiene and sanitation assessments and guidance for workplaces, facilities and public environments, supporting clean, safe and healthy conditions.",
        value:
          "Improved hygiene standards, reduced illness transmission and healthier environments for workers and visitors.",
      },
      {
        title: "Waste Management",
        description:
          "Waste management assessments and advice covering waste classification, handling, storage and disposal practices to support compliant and environmentally responsible operations.",
        value: "Reduced environmental impact, compliant waste handling and lower disposal risk.",
      },
      {
        title: "Environmental Monitoring Support",
        description:
          "Support for monitoring environmental conditions relevant to health and safety, helping organisations track performance and respond to issues as they arise.",
        value: "Ongoing visibility of environmental health performance and early identification of emerging issues.",
      },
    ],
    includes: [
      "Review of environmental health factors on and around your site",
      "Hygiene and sanitation assessment and guidance",
      "Advice on waste classification, handling, storage and disposal",
      "Support for tracking environmental conditions over time",
      "Practical recommendations for improvement",
    ],
    benefits: [
      "Clear insight into environmental health risks",
      "Healthier conditions for workers and visitors",
      "More responsible waste handling and disposal",
      "Earlier identification of emerging issues",
    ],
    faqs: [
      {
        question: "Which types of facilities can you assess?",
        answer:
          "We support workplaces, facilities and public environments across the industrial, commercial and public sectors. Tell us about your site and we will confirm whether the work falls within our scope.",
      },
      {
        question: "Can environmental health work be combined with safety services?",
        answer:
          "Yes. Environmental health, occupational health and safety, and training can be combined in one engagement where that suits your organisation.",
      },
      {
        question: "What do we receive at the end of an assessment?",
        answer:
          "Findings and practical recommendations for improvement. The exact deliverables are confirmed in the scope of work before the engagement starts.",
      },
    ],
    cta: {
      heading: "Protect environments and communities",
      body: "Discuss your site, facility or community setting with us and we will help you define the right scope.",
      label: "Request an Environmental Health Consultation",
    },
  },
  "training-capacity-building": {
    id: "training-capacity-building",
    title: "Training & Capacity Building",
    href: "/services/training-capacity-building",
    image: { src: "/images/service-training-capacity-building.jpg", alt: "Modern training room with tiered desks, a lectern and a presentation screen" },
    summary:
      "Targeted training, workshops and awareness sessions that build organisational capability in health, safety and environmental management.",
    intro:
      "Knowledgeable teams make safer workplaces. Our training and capacity-building programmes develop practical skills and awareness that support sustainable health, safety and environmental performance.",
    categoriesHeading: "Training areas",
    categories: [
      {
        title: "Occupational Health & Safety Awareness",
        description:
          "Awareness sessions that build a foundation of safety knowledge among workers, supervisors and management.",
        topics: ["General workplace safety", "Hazard identification", "Personal protective equipment", "Emergency procedures"],
      },
      {
        title: "Environmental Health Training",
        description:
          "Training focused on environmental health practices that protect workers, facilities and surrounding communities.",
        topics: ["Hygiene and sanitation", "Waste handling", "Environmental awareness", "Community health"],
      },
      {
        title: "Risk Assessment Workshops",
        description:
          "Practical workshops that equip teams to conduct and document risk assessments relevant to their work areas.",
        topics: ["Hazard identification", "Risk rating", "Control selection", "Documentation"],
      },
      {
        title: "Capacity Building Programmes",
        description:
          "Longer-term capacity-building support to strengthen organisational systems, processes and internal capability.",
        topics: ["Safety management systems", "Compliance readiness", "Incident investigation", "Auditing fundamentals"],
      },
    ],
    includes: [
      "Sessions tailored to your workforce and industry",
      "On-site or virtual delivery",
      "Practical workshops based on your work areas",
      "Content for workers, supervisors and management",
      "Longer-term capacity-building support where needed",
    ],
    benefits: [
      "Practical skills your team can apply at work",
      "Better awareness of hazards and controls",
      "Stronger internal systems and processes",
      "More confident participation in risk assessments",
    ],
    faqs: [
      {
        question: "Is training delivered on site or online?",
        answer:
          "Both are possible. Sessions can be delivered on site or virtually, depending on the topic, your team and your location.",
      },
      {
        question: "Can the content be tailored to our industry?",
        answer:
          "Yes. Sessions are tailored to your workforce and industry so that the examples are relevant to the work your team does.",
      },
      {
        question: "Who should attend?",
        answer:
          "Awareness sessions suit workers, supervisors and management. Risk assessment workshops are best for the people who carry out or document assessments in their work areas.",
      },
    ],
    cta: {
      heading: "Build organisational capability",
      body: "Share your training goals, audience and preferred format, and we will discuss a suitable programme.",
      label: "Discuss Training Needs",
    },
  },
}

export const SERVICE_LIST = Object.values(SERVICE_CONTENT)

export interface IndustryContent {
  id: string
  name: string
  image: PageImage
  description: string
  challenges: string[]
  focus: string[]
  benefits: string[]
  services: ServiceId[]
}

const ALL_SERVICES: ServiceId[] = ["occupational-health-safety", "environmental-health", "training-capacity-building"]

export const INDUSTRY_LIST: IndustryContent[] = [
  {
    id: "manufacturing-industrial",
    name: "Manufacturing & Industrial",
    image: { src: "/images/industry-manufacturing.jpg", alt: "Clean, well-lit industrial workshop with a long assembly track and equipment along both sides" },
    description:
      "Factory and plant environments with machinery, production lines and workplace safety obligations.",
    challenges: [
      "Moving machinery and production equipment",
      "Exposure to noise, dust and chemicals",
      "Manual handling and repetitive work",
    ],
    focus: [
      "Occupational Health and Safety Management",
      "Occupational Hygiene and Workplace Health",
      "Environmental Management and Compliance",
      "Legislative Compliance, Auditing and Training",
    ],
    benefits: [
      "Hazards identified before they cause harm",
      "Clear documentation for audits and inspections",
      "Teams that understand safe work practices",
    ],
    services: ALL_SERVICES,
  },
  {
    id: "construction-engineering",
    name: "Construction & Engineering",
    image: { src: "/images/industry-construction.jpg", alt: "Construction site with a tower crane, scaffolding and workers in hard hats" },
    description:
      "Construction sites and engineering projects with dynamic work environments and high-risk activities.",
    challenges: [
      "Site conditions that change from day to day",
      "High-risk work at height and in excavations",
      "Several contractors working side by side",
    ],
    focus: ["Site safety management", "Working at height", "Contractor management", "Excavation safety"],
    benefits: [
      "Risks reviewed as the project progresses",
      "Consistent safety expectations on site",
      "Better prepared supervisors and workers",
    ],
    services: ["occupational-health-safety", "training-capacity-building"],
  },
  {
    id: "mining-resources",
    name: "Mining & Resources",
    image: { src: "/images/industry-mining.jpg", alt: "Loaded haul truck driving through an open-pit mine" },
    description:
      "Mining and resource extraction operations requiring rigorous health, safety and environmental controls.",
    challenges: [
      "Dust, noise and hazardous substances",
      "Heavy mobile equipment and remote sites",
      "Effects on surrounding land and communities",
    ],
    focus: ["Hazardous substances", "Ventilation and air quality", "Emergency response", "Environmental monitoring"],
    benefits: [
      "Clearer view of health and environmental risks",
      "Practical, prioritised control recommendations",
      "Improved emergency awareness",
    ],
    services: ALL_SERVICES,
  },
  {
    id: "healthcare-medical",
    name: "Healthcare & Medical",
    image: { src: "/images/industry-healthcare.jpg", alt: "Bright hospital corridor with handrails and a row of seats" },
    description:
      "Healthcare facilities where hygiene, sanitation and occupational health protect both staff and patients.",
    challenges: [
      "Preventing the spread of infection",
      "Safe handling and disposal of waste",
      "Protecting staff from workplace exposure",
    ],
    focus: ["Infection control", "Waste management", "Staff safety", "Environmental hygiene"],
    benefits: [
      "Healthier conditions for staff and patients",
      "More consistent hygiene and waste practices",
      "Greater awareness across teams",
    ],
    services: ALL_SERVICES,
  },
  {
    id: "education-training",
    name: "Education & Training",
    image: { src: "/images/industry-education.jpg", alt: "Row of school desks and green chairs in a hall" },
    description:
      "Schools, colleges and training institutions responsible for the safety of learners, staff and visitors.",
    challenges: [
      "Large numbers of learners, staff and visitors",
      "Hygiene in shared classrooms and facilities",
      "Being ready to respond to an emergency",
    ],
    focus: ["Facility safety", "Emergency planning", "Hygiene standards", "Occupational health"],
    benefits: [
      "Safer facilities for learners and staff",
      "Clearer emergency responsibilities",
      "Better hygiene in shared spaces",
    ],
    services: ALL_SERVICES,
  },
  {
    id: "government-public-sector",
    name: "Government & Public Sector",
    image: { src: "/images/industry-government.jpg", alt: "Modern government office building beside a city intersection" },
    description:
      "Public sector facilities and services serving communities with public accountability and service delivery obligations.",
    challenges: [
      "Facilities that serve large numbers of people",
      "Public accountability for health and safety",
      "Environmental health needs within communities",
    ],
    focus: ["Public safety", "Facility compliance", "Environmental health", "Risk management"],
    benefits: [
      "Documented findings that support accountability",
      "Healthier environments for communities",
      "Stronger internal capability",
    ],
    services: ALL_SERVICES,
  },
]

export const ENGAGEMENT_STEPS = [
  { title: "Enquiry", description: "You send us your requirements using the quote form, email or telephone." },
  { title: "Consultation", description: "We discuss your organisation, site, risks and objectives." },
  { title: "Scope of Work", description: "We define what will be done, where, and what you will receive." },
  { title: "Proposal", description: "You receive a proposal based on the scope of work." },
  { title: "Agreement", description: "Both parties confirm the terms and timing before work starts." },
  { title: "Delivery", description: "We carry out the work and hand over the agreed deliverables." },
]

export const PHONE_NUMBERS = [
  { display: "081 856 0834", href: "tel:+27818560834" },
  { display: "062 097 2336", href: "tel:+27620972336" },
]

/** Link to the quote form with the service or industry already selected. */
export function quoteHref(params: { service?: string; industry?: string }) {
  return `/request-quote?${new URLSearchParams(params)}`
}
