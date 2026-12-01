import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { hasWhatsApp, site } from "@/data/site";
import { projectTypes } from "@/lib/enquiry";

export const metadata: Metadata = {
  title: "Contact & Quote",
  description: "Request a quotation for playground, outdoor gym or recreational equipment for your project.",
};

type Props = { searchParams: Promise<{ type?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { type } = await searchParams;
  const defaultType = type && projectTypes.includes(type) ? type : "";
  const c = site.contact;
  const hasDetails = c.phone || c.email || c.address || hasWhatsApp;

  return (
    <>
      <PageHero eyebrow="Contact & quote" title="Tell us about your project">
        Share a few details and we will respond with a quotation. Shortlisted products from your enquiry list are included automatically.
      </PageHero>
      <div className="container-x grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <EnquiryForm defaultProjectType={defaultType} />
        </div>
        <aside id="contact-details" className="lg:col-span-4">
          <div className="rounded-3xl bg-ink p-7 text-white">
            <h2 className="font-display text-3xl font-extrabold uppercase italic">Direct contact</h2>
            {hasDetails ? (
              <ul className="mt-5 space-y-4">
                {c.phone && (
                  <li className="flex gap-3"><Phone className="mt-1 shrink-0 text-sun" size={20} /><a href={`tel:${c.phone}`}>{c.phone}</a></li>
                )}
                {hasWhatsApp && (
                  <li className="flex gap-3"><MessageCircle className="mt-1 shrink-0 text-sun" size={20} /><a href={`https://wa.me/${c.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
                )}
                {c.email && (
                  <li className="flex gap-3"><Mail className="mt-1 shrink-0 text-sun" size={20} /><a href={`mailto:${c.email}`}>{c.email}</a></li>
                )}
                {c.address && (
                  <li className="flex gap-3"><MapPin className="mt-1 shrink-0 text-sun" size={20} /><span>{c.address}</span></li>
                )}
              </ul>
            ) : (
              <p className="mt-4 text-white/70">Contact details will appear here once they are added to the site configuration.</p>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
