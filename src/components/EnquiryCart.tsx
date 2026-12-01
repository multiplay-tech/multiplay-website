"use client";

import Image from "next/image";
import Link from "next/link";
import { ClipboardList, Minus, Plus, Trash2 } from "lucide-react";
import { getProduct } from "@/data/products";
import { EnquiryForm } from "./EnquiryForm";
import { useEnquiry } from "./EnquiryProvider";

export function EnquiryCart() {
  const { items, ready, setQty, remove } = useEnquiry();

  if (!ready) {
    return <div className="container-x py-20" aria-busy="true"><div className="h-40 animate-pulse rounded-3xl bg-ink/5" /></div>;
  }

  return (
    <div className="container-x grid gap-10 py-14 lg:grid-cols-12">
      <section className="lg:col-span-5" aria-labelledby="list-heading">
        <h2 id="list-heading" className="display-md">Shortlisted products</h2>
        {items.length === 0 ? (
          <div className="mt-6 grid place-items-center rounded-3xl border-2 border-dashed border-ink/20 bg-white px-6 py-14 text-center">
            <ClipboardList size={44} className="text-ink/40" />
            <p className="mt-3 max-w-xs text-ink/70">Your list is empty. You can still send a general enquiry using the form, or browse the catalog.</p>
            <Link href="/catalog" className="btn btn-dark mt-5">Browse Catalog</Link>
          </div>
        ) : (
          <ul className="mt-6 space-y-3">
            {items.map((i) => {
              const p = getProduct(i.slug);
              if (!p) return null;
              return (
                <li key={i.slug} className="flex gap-4 rounded-2xl bg-white p-3 ring-1 ring-ink/5">
                  <Link href={`/products/${p.slug}`} className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image src={p.images[0]} alt={p.name} fill sizes="112px" className={p.shot === "studio" ? "object-contain p-1" : "object-cover"} />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <Link href={`/products/${p.slug}`} className="font-display text-xl font-bold uppercase italic leading-tight hover:text-brand">{p.name}</Link>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1" role="group" aria-label={`Quantity for ${p.name}`}>
                        <button type="button" aria-label="Decrease quantity" onClick={() => setQty(i.slug, i.qty - 1)} className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink/15 hover:border-ink"><Minus size={16} /></button>
                        <span className="w-9 text-center font-bold" aria-live="polite">{i.qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => setQty(i.slug, i.qty + 1)} className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink/15 hover:border-ink"><Plus size={16} /></button>
                      </div>
                      <button type="button" onClick={() => remove(i.slug)} aria-label={`Remove ${p.name}`} className="grid h-11 w-11 place-items-center rounded-full text-brand hover:bg-brand/10"><Trash2 size={18} /></button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <section className="lg:col-span-7" aria-labelledby="send-heading">
        <h2 id="send-heading" className="display-md mb-6">Send your enquiry</h2>
        <EnquiryForm />
      </section>
    </div>
  );
}
