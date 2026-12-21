export const BRAND = {
  name: "N.M. EnviroShield Consulting (Pty) Ltd.",
  tagline: "Protecting People. Preserving Environments.",
  shortName: "EnviroShield",
} as const

export const COLORS = {
  forest: "#174B39",
  deep: "#103528",
  light: "#EAF1ED",
  gold: "#C6A66A",
  offWhite: "#F5F7F5",
} as const

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/industries", label: "Industries We Serve" },
  { href: "/approach", label: "Our Approach" },
  { href: "/business-model", label: "Business Model & Engagement" },
  { href: "/request-quote", label: "Request a Quote" },
  { href: "/contact", label: "Contact Us" },
] as const

export const SERVICES = [
  {
    id: "occupational-health-safety",
    title: "Occupational Health & Safety",
    description:
      "Workplace inspections, risk assessments, compliance support, safety documentation and awareness programmes designed to protect workers and meet regulatory obligations.",
    href: "/services/occupational-health-safety",
  },
  {
    id: "environmental-health",
    title: "Environmental Health",
    description:
      "Environmental health assessments, hygiene, sanitation and waste management services that safeguard communities and natural environments.",
    href: "/services/environmental-health",
  },
  {
    id: "training-capacity-building",
    title: "Training & Capacity Building",
    description:
      "Targeted training, workshops and awareness sessions that build organisational capability in health, safety and environmental management.",
    href: "/services/training-capacity-building",
  },
] as const

export const COMPANY_CONTACT = {
  email: "nmenviroshieldconsulting@gmail.com",
  phone: "081 856 0834 / 062 097 2336",
  address: null as string | null,
  city: null as string | null,
} as const

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mrpkzqrn"

// Links shown in the navbars. Request a Quote and Contact Us are reached through the navbar buttons instead.
export const MENU_LINKS = NAV_LINKS.filter((link) => link.href !== "/request-quote" && link.href !== "/contact")
