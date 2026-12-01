"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ClipboardList, Menu, X } from "lucide-react";
import { useEnquiry } from "./EnquiryProvider";
import { site } from "@/data/site";

const nav = [
  { href: "/catalog", label: "Catalog" },
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { count, ready } = useEnquiry();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-ink/95 backdrop-blur shadow-lg" : "bg-gradient-to-b from-ink/80 to-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-white" aria-label={`${site.name} home`}>
          <Image src="/images/brand/logo-round.jpeg" alt="" width={48} height={48} className="h-11 w-11 rounded-full" priority />
          <span className="hidden font-display text-xl font-extrabold uppercase italic leading-none sm:block">
            Multiplay <span className="text-brand-light">&amp;</span> Equipments
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`relative font-display text-lg font-bold uppercase tracking-wide text-white transition hover:text-sun ${
                  active ? "text-sun" : ""
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/enquiry"
            className="relative inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand px-4 font-display text-base font-bold uppercase tracking-wide text-white transition hover:bg-brand-light"
            aria-label={`Enquiry list, ${ready ? count : 0} items`}
          >
            <ClipboardList size={18} />
            <span className="hidden sm:inline">Enquiry</span>
            {ready && count > 0 && (
              <span className="grid h-6 min-w-6 place-items-center rounded-full bg-sun px-1 text-sm font-bold text-ink">{count}</span>
            )}
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-white md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="container-x flex h-[calc(100dvh-72px)] flex-col gap-2 pb-10 pt-6 md:hidden" aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...nav].map((n) => (
            <Link key={n.href} href={n.href} className="border-b border-white/10 py-4 font-display text-4xl font-extrabold uppercase italic text-white">
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-red mt-auto">
            Request a Project Quote
          </Link>
        </nav>
      )}
    </header>
  );
}
