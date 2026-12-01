import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { hasWhatsApp, site } from "@/data/site";
import { Reveal } from "../Motion";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-brand py-24 text-white sm:py-36">
      <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-sun/90 mix-blend-multiply" />
      <div aria-hidden className="absolute -bottom-24 right-[8%] h-80 w-80 rounded-full bg-sky/80 mix-blend-multiply" />
      <div aria-hidden className="absolute bottom-10 left-[40%] h-24 w-24 rounded-full bg-leaf/90 mix-blend-multiply" />
      <div className="grain absolute inset-0 opacity-20 mix-blend-overlay" aria-hidden />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="display-xl mx-auto max-w-5xl">Let&rsquo;s build your next play space.</h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/90">
            Tell us about your project and we will come back with a quotation.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-dark">
              Request a Project Quote
            </Link>
            <Link href="/contact#contact-details" className="btn btn-ghost text-white">
              Contact Us
            </Link>
            {hasWhatsApp && (
              <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                <MessageCircle size={20} /> WhatsApp
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
