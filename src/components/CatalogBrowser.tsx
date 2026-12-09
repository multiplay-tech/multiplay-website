"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, SearchX, SlidersHorizontal } from "lucide-react";
import { categories } from "@/data/categories";
import { products, type Product } from "@/data/products";
import { equipmentLabels, muscleLabels, isEquipmentType, isMuscleGroup } from "@/data/gym-classification";
import { PAGE_SIZE, createPaginationKey, emptyGymFilters, filterCatalogue, gymFilterUrl, readGymFilters, type GymFilters } from "./catalog-filters";
import { ProductCard } from "./ProductCard";

type Sort = "default" | "az" | "za";
const pill = "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold";
const selectedStyle = "border-brand bg-brand text-white";
const idleStyle = "border-ink/15 bg-white hover:border-ink/50";

function toggle<T>(values: T[], value: T) {
  return values.includes(value) ? values.filter(item => item !== value) : [...values, value];
}

const gymProducts = products.filter(product => product.category === "gym-equipment");
const types = Object.keys(equipmentLabels).filter(isEquipmentType)
  .map(id => ({ id, count: gymProducts.filter(p => p.gym?.status === "classified" && p.gym.equipmentType === id).length }))
  .filter(item => item.count > 0);
const muscles = Object.keys(muscleLabels).filter(isMuscleGroup)
  .filter(id => gymProducts.some(p => p.gym?.status === "classified" && p.gym.muscleGroups.includes(id)));

function GymFilterPanel({ filters, onChange, onClear }: {
  filters: GymFilters;
  onChange: (filters: GymFilters) => void;
  onClear: () => void;
}) {
  const count = filters.equipment.length + filters.muscles.length;
  return <details className="mt-5 rounded-2xl border border-ink/15 bg-white/70 px-4 sm:px-5">
    <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 font-semibold">
      <SlidersHorizontal size={18} aria-hidden="true" /> Filters
      {count > 0 && <span className="rounded-full bg-brand px-2 text-sm text-white">{count} active</span>}
      <span aria-hidden="true" className="ml-auto text-ink/65">⌄</span>
    </summary>
    <div className="space-y-5 border-t border-ink/10 py-4">
      <fieldset>
        <legend className="mb-2 font-semibold">Equipment Type</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!filters.equipment.length}
            onClick={() => onChange({ ...filters, equipment: [] })}
            className={`${pill} ${filters.equipment.length ? idleStyle : selectedStyle}`}>
            All Equipment <span className="opacity-80">{gymProducts.length}</span>
          </button>
          {types.map(({ id, count }) => <button key={id} type="button" aria-pressed={filters.equipment.includes(id)}
            onClick={() => onChange({ ...filters, equipment: toggle(filters.equipment, id) })}
            className={`${pill} ${filters.equipment.includes(id) ? selectedStyle : idleStyle}`}>
            {equipmentLabels[id]} <span className="opacity-80">{count}</span>
          </button>)}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 font-semibold">Target Muscle Group / Usage</legend>
        <div className="flex flex-wrap gap-2">
          {muscles.map(id => <button key={id} type="button" aria-pressed={filters.muscles.includes(id)}
            onClick={() => onChange({ ...filters, muscles: toggle(filters.muscles, id) })}
            className={`${pill} ${filters.muscles.includes(id) ? selectedStyle : idleStyle}`}>{muscleLabels[id]}</button>)}
          {filters.muscles.length > 0 && <button type="button" className="min-h-11 px-2 text-sm underline"
            onClick={() => onChange({ ...filters, muscles: [] })}>Clear muscle filters</button>}
        </div>
      </fieldset>
      {count > 0 && <button type="button" onClick={onClear} className="min-h-11 text-sm font-semibold underline">Clear all filters</button>}
    </div>
  </details>;
}

function CatalogResults({ results, onClear }: { results: Product[]; onClear: () => void }) {
  const [visible, setVisible] = useState(PAGE_SIZE);
  return <>
    <p className="mt-6 text-sm text-ink/60" aria-live="polite">Showing {Math.min(visible, results.length)} of {results.length} products</p>
    {results.length > 0 ? <>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" data-testid="catalog-grid">
        {results.slice(0, visible).map((product, index) => <ProductCard key={product.slug} product={product} priority={index < 4} />)}
      </div>
      {visible < results.length && <div className="mt-10 text-center">
        <button type="button" className="btn btn-dark" onClick={() => setVisible(value => value + PAGE_SIZE)}>Load more</button>
      </div>}
    </> : <div className="mt-10 rounded-3xl border-2 border-dashed border-ink/20 bg-white px-6 py-16 text-center">
      <SearchX size={44} className="mx-auto text-ink/40" />
      <h2 className="mt-4 font-display text-3xl font-bold">No products match</h2>
      <p className="mt-2 text-ink/70">Try a different search or clear your filters to see more equipment.</p>
      <button type="button" onClick={onClear} className="btn btn-dark mt-6">Clear search and filters</button>
    </div>}
  </>;
}

export function CatalogBrowser({ fixedCategory }: { fixedCategory?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(fixedCategory ?? "all");
  const [tag, setTag] = useState("all");
  const [sort, setSort] = useState<Sort>("default");
  const [filters, setFilters] = useState<GymFilters>(emptyGymFilters);
  const selected = fixedCategory ?? category;
  const showGymFilters = selected === "gym-equipment";

  useEffect(() => {
    if (fixedCategory !== "gym-equipment") return;
    const sync = () => setFilters(readGymFilters(window.location.search));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [fixedCategory]);

  function updateFilters(next: GymFilters) {
    setFilters(next);
    if (fixedCategory === "gym-equipment") {
      const current = new URL(window.location.href);
      const destination = gymFilterUrl(current, next);
      if (destination !== current.pathname + current.search + current.hash) {
        window.history.pushState(null, "", destination);
      }
    }
  }

  function clear() {
    setQuery("");
    setTag("all");
    updateFilters(emptyGymFilters);
  }

  const activeFilters = showGymFilters ? filters : emptyGymFilters;
  const results = useMemo(() => filterCatalogue(products, selected, tag, query, activeFilters)
    .sort((a,b) => sort === "az" ? a.name.localeCompare(b.name) : sort === "za"
      ? b.name.localeCompare(a.name) : Number(b.featured) - Number(a.featured)),
  [selected, tag, query, activeFilters, sort]);
  const categoryProducts = products.filter(p => selected === "all" || p.category === selected);
  const tags = [...new Set(categoryProducts.map(p => p.tag).filter((value): value is string => Boolean(value)))].sort();

  return <div className={fixedCategory ? "py-8" : "container-x py-12 sm:py-16"}>
    <div className="flex flex-col gap-4 lg:flex-row">
      <label className="relative min-w-0 flex-1">
        <span className="sr-only">Search products</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/50" size={20} />
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search equipment…" className="field pl-12" />
      </label>
      <label className="flex items-center gap-3"><span>Sort</span>
        <select value={sort} onChange={e => setSort(e.target.value as Sort)} className="field w-auto">
          <option value="default">Featured</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option>
        </select>
      </label>
      {tags.length > 0 && <label className="flex items-center gap-3"><span>Type</span>
        <select value={tag} onChange={e => setTag(e.target.value)} className="field w-auto">
          <option value="all">All types</option>{tags.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>}
    </div>
    {!fixedCategory && <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Categories">
      {[{ slug: "all", name: "All" }, ...categories].map(item => <button key={item.slug} type="button" role="tab"
        aria-selected={selected === item.slug} className={`${pill} ${selected === item.slug ? selectedStyle : idleStyle}`}
        onClick={() => { setCategory(item.slug); setTag("all"); setFilters(emptyGymFilters); }}>{item.name}</button>)}
    </div>}
    {showGymFilters && <GymFilterPanel filters={filters} onChange={updateFilters} onClear={clear} />}
    {categoryProducts.length === 0
      ? <div className="mt-10 rounded-3xl border-2 border-dashed border-ink/20 bg-white px-6 py-16 text-center">
          <h2 className="font-display text-3xl font-bold">Catalogue coming soon</h2>
          <Link href="/contact" className="btn btn-red mt-6">Ask About This Range</Link>
        </div>
      : <CatalogResults key={createPaginationKey(selected, tag, query, sort, activeFilters)} results={results} onClear={clear} />}
  </div>;
}
