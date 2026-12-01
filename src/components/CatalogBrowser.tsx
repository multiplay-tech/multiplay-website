"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

type Sort = "default" | "az" | "za";

export function CatalogBrowser() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [subcat, setSubcat] = useState<string>("all");
  const [sort, setSort] = useState<Sort>("default");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (subcat === "all" || p.subcategory === subcat) &&
        (!term || `${p.name} ${p.subcategory ?? ""} ${p.short} ${p.description}`.toLowerCase().includes(term)),
    );
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [q, cat, subcat, sort]);

  const subcategories = Array.from(new Set(products
    .filter((p) => cat === "all" || p.category === cat)
    .map((p) => p.subcategory)
    .filter((value): value is string => Boolean(value))))
    .sort((a, b) => a.localeCompare(b));

  const activeCat = categories.find((c) => c.slug === cat);

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <label className="relative block flex-1">
          <span className="sr-only">Search products</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/50" size={20} />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search slides, swings, gym stations…"
            className="field pl-12"
          />
        </label>
        <label className="flex items-center gap-3">
          <span className="eyebrow text-ink/60">Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field w-auto">
            <option value="default">Featured</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
          </select>
        </label>
      </div>

      {subcategories.length > 1 && (
        <label className="mt-5 flex max-w-sm items-center gap-3">
          <span className="eyebrow shrink-0 text-ink/60">Refine</span>
          <select value={subcat} onChange={(e) => setSubcat(e.target.value)} className="field">
            <option value="all">All subcategories</option>
            {subcategories.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
      )}

      <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Categories">
        {[{ slug: "all", name: "All" }, ...categories].map((c) => {
          const on = cat === c.slug;
          return (
            <button
              key={c.slug}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setCat(c.slug)}
              className={`min-h-[44px] shrink-0 rounded-full border-2 px-5 font-display text-base font-bold uppercase tracking-wide transition ${
                on ? "border-brand bg-brand text-white" : "border-ink/15 bg-white hover:border-ink"
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-ink/60" aria-live="polite">
        {results.length} {results.length === 1 ? "product" : "products"}
      </p>

      {results.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-10 grid place-items-center rounded-3xl border-2 border-dashed border-ink/20 bg-white px-6 py-16 text-center">
          <SearchX size={44} className="text-ink/40" />
          <h2 className="mt-4 font-display text-3xl font-bold uppercase italic">
            {activeCat && !q ? `Ask us about ${activeCat.name}` : "No products match"}
          </h2>
          <p className="mt-2 max-w-md text-ink/70">
            {activeCat && !q
              ? "We supply this range. Tell us what you need and we will send details and a quotation."
              : "Try a different search or category, or tell us what you are looking for."}
          </p>
          <Link href="/contact" className="btn btn-red mt-6">
            Ask About This Range
          </Link>
        </div>
      )}
    </div>
  );
}
