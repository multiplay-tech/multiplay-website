/**
 * Central business details.
 * Fill these in with the client's verified information. Anything left empty
 * is hidden from the UI (nothing is invented).
 *
 * whatsapp: digits only with country code, e.g. "919876543210"
 */
export const site = {
  name: "Multiplay & Equipments",
  shortName: "Multiplay",
  tagline: "Building Fitness, Building a Better You",
  description:
    "Playground, outdoor gym and recreational equipment for schools, parks, housing societies, resorts and commercial play zones.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  contact: {
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
  },
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
} as const;

export const hasWhatsApp = site.contact.whatsapp.trim().length > 0;
