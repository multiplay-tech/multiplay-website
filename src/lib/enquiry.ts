import { site } from "@/data/site";

export type EnquiryLine = { name: string; qty: number };

export type EnquiryFields = {
  name: string;
  phone: string;
  email: string;
  organization: string;
  projectType: string;
  location: string;
  categories: string[];
  size: string;
  message: string;
};

export const projectTypes = [
  "School playground",
  "Residential society",
  "Public park / municipal",
  "Resort or hotel",
  "Mall / commercial play zone",
  "Contractor / developer project",
  "Single product purchase",
  "Other",
];

export function buildEnquiryText(f: EnquiryFields, lines: EnquiryLine[]): string {
  const rows: string[] = [`New enquiry for ${site.name}`, ""];
  rows.push(`Name: ${f.name}`, `Phone: ${f.phone}`);
  if (f.email) rows.push(`Email: ${f.email}`);
  if (f.organization) rows.push(`Organization: ${f.organization}`);
  rows.push(`Project type: ${f.projectType}`, `Location: ${f.location}`);
  if (f.categories.length) rows.push(`Interested in: ${f.categories.join(", ")}`);
  if (f.size) rows.push(`Project size / quantity: ${f.size}`);
  if (lines.length) {
    rows.push("", "Shortlisted products:");
    lines.forEach((l) => rows.push(`- ${l.name} x ${l.qty}`));
  }
  if (f.message) rows.push("", `Message: ${f.message}`);
  return rows.join("\n");
}

export function whatsappUrl(text: string): string | null {
  const number = site.contact.whatsapp.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(text: string): string | null {
  if (!site.contact.email) return null;
  return `mailto:${site.contact.email}?subject=${encodeURIComponent("Quotation enquiry")}&body=${encodeURIComponent(text)}`;
}

export type Errors = Partial<Record<keyof EnquiryFields, string>>;

export function validate(f: EnquiryFields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (f.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number.";
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "That email doesn't look right.";
  if (!f.projectType) e.projectType = "Please choose a project type.";
  if (f.location.trim().length < 2) e.location = "Please tell us the project location.";
  return e;
}
