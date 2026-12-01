import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { categories } from "@/data/categories";
import { hasWhatsApp, site } from "@/data/site";

export function Footer() {
  const c = site.contact;
  const socials = Object.entries(site.social).filter(([, v]) => v);
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Image src="/images/brand/logo-round.jpeg" alt={site.name} width={120} height={120} className="h-24 w-24 rounded-full" />
          <p className="mt-5 max-w-sm text-white/70">{site.description}</p>
          <p className="mt-3 font-display text-lg font-bold uppercase italic text-brand-light">{site.tagline}</p>
          {hasWhatsApp && (
            <a
              href={`https://wa.me/${c.whatsapp.replace(/\D/g, "")}`}
              className="btn btn-light mt-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={20} /> WhatsApp Us
            </a>
          )}
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow mb-4 text-sun">Categories</h3>
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link href={`/catalog/${cat.slug}`} className="text-white/75 transition hover:text-white">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="eyebrow mb-4 text-sun">Explore</h3>
          <ul className="space-y-2">
            {[
              ["/catalog", "Catalog"],
              ["/solutions", "Solutions"],
              ["/about", "About"],
              ["/contact", "Request a Quote"],
              ["/enquiry", "Enquiry List"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-white/75 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow mb-4 text-sun">Contact</h3>
          <ul className="space-y-3 text-white/75">
            {c.phone && (
              <li className="flex gap-2">
                <Phone size={18} className="mt-1 shrink-0" />
                <a href={`tel:${c.phone}`}>{c.phone}</a>
              </li>
            )}
            {c.email && (
              <li className="flex gap-2">
                <Mail size={18} className="mt-1 shrink-0" />
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </li>
            )}
            {c.address && (
              <li className="flex gap-2">
                <MapPin size={18} className="mt-1 shrink-0" />
                <span>{c.address}</span>
              </li>
            )}
            {!c.phone && !c.email && !c.address && (
              <li>
                Use the <Link href="/contact" className="text-white underline">quote form</Link> to reach us.
              </li>
            )}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-4 flex gap-4">
              {socials.map(([k, v]) => (
                <li key={k}>
                  <a href={v} className="capitalize underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
                    {k}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-5 text-sm text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Product specifications and pricing are provided on quotation.</span>
        </div>
      </div>
    </footer>
  );
}
