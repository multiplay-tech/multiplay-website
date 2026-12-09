"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

type Sort = "default" | "az" | "za";
export function CatalogBrowser({ fixedCategory }: { fixedCategory?: string }) {
  const [q,setQ]=useState(""), [cat,setCat]=useState(fixedCategory ?? "all"), [tag,setTag]=useState("all");
  const [sort,setSort]=useState<Sort>("default"), [visible,setVisible]=useState(24);
  const selected=fixedCategory ?? cat;
  const results=useMemo(()=>{
    const term=q.trim().toLowerCase();
    const list=products.filter(p=>(selected==="all" || p.category===selected) && (tag==="all" || p.tag===tag)
      && (!term || [p.name,p.short,p.description,p.tag].join(" ").toLowerCase().includes(term)));
    return list.sort((a,b)=>sort==="az"?a.name.localeCompare(b.name):sort==="za"?b.name.localeCompare(a.name):Number(b.featured)-Number(a.featured));
  },[q,selected,tag,sort]);
  const tags=Array.from(new Set(products.filter(p=>selected==="all" || p.category===selected).map(p=>p.tag).filter((t):t is string=>Boolean(t)))).sort();
  const active=categories.find(c=>c.slug===selected);
  return <div className={fixedCategory?"py-8":"container-x py-12 sm:py-16"}>
    <div className="flex flex-col gap-4 lg:flex-row">
      <label className="relative flex-1">
        <span className="sr-only">Search products</span><Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/50" size={20}/>
        <input type="search" value={q} onChange={e=>{setQ(e.target.value);setVisible(24);}} placeholder="Search equipment…" className="field pl-12"/>
      </label>
      <label className="flex items-center gap-3"><span>Sort</span>
        <select value={sort} onChange={e=>{setSort(e.target.value as Sort);setVisible(24);}} className="field w-auto">
          <option value="default">Featured</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option>
        </select>
      </label>
      {tags.length>0 && <label className="flex items-center gap-3"><span>Type</span>
        <select value={tag} onChange={e=>{setTag(e.target.value);setVisible(24);}} className="field w-auto">
          <option value="all">All types</option>{tags.map(t=><option key={t}>{t}</option>)}
        </select>
      </label>}
    </div>
    {!fixedCategory && <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Categories">
      {[{slug:"all",name:"All"},...categories].map(c=><button type="button" role="tab" aria-selected={selected===c.slug} key={c.slug}
        onClick={()=>{setCat(c.slug);setTag("all");setVisible(24);}}
        className={`min-h-[44px] rounded-full border-2 px-5 py-2 font-semibold ${selected===c.slug?"border-brand bg-brand text-white":"border-ink/15 bg-white"}`}>{c.name}</button>)}
    </div>}
    <p className="mt-6 text-sm text-ink/60" aria-live="polite">Showing {Math.min(visible,results.length)} of {results.length} products</p>
    {results.length ? <>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" data-testid="catalog-grid">
        {results.slice(0,visible).map((p,i)=><ProductCard key={p.slug} product={p} priority={i<4}/>)}
      </div>
      {visible<results.length && <div className="mt-10 text-center"><button type="button" className="btn btn-dark" onClick={()=>setVisible(n=>n+24)}>Load more</button></div>}
    </> : <div className="mt-10 rounded-3xl border-2 border-dashed border-ink/20 bg-white px-6 py-16 text-center">
      <SearchX size={44} className="mx-auto text-ink/40"/><h2 className="mt-4 font-display text-3xl font-bold">{active && !q ? "Catalogue coming soon" : "No products match"}</h2>
      <p className="mt-2 text-ink/70">Tell us what you are looking for and we will share available options.</p>
      <Link href="/contact" className="btn btn-red mt-6">Ask About This Range</Link>
    </div>}
  </div>;
}
