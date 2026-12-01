import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/categories";
import { ProductMedia } from "./ProductMedia";
import { AddToEnquiry } from "./AddToEnquiry";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const cat = getCategory(product.category);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition-shadow duration-500 hover:shadow-lift">
      <Link href={`/products/${product.slug}`} className="block" aria-label={`View ${product.name}`}>
        <ProductMedia
          product={product}
          priority={priority}
          sizes="(min-width:1024px) 25vw, (min-width:640px) 45vw, 90vw"
          className="aspect-[4/3]"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="eyebrow text-brand">{cat?.name}</span>
        <h3 className="font-display text-2xl font-bold uppercase italic leading-none">{product.name}</h3>
        <p className="text-sm leading-relaxed text-ink/70">{product.short}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-ink px-4 py-2 font-display text-base font-bold uppercase tracking-wide text-white transition hover:bg-brand"
          >
            View Product <ArrowUpRight size={18} />
          </Link>
          <AddToEnquiry slug={product.slug} />
        </div>
      </div>
    </article>
  );
}
