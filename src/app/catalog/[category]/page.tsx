import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { productsByCategory } from "@/data/products";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { CategoryIcon } from "@/components/CategoryIcon";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  return c ? { title: c.name, description: c.blurb } : {};
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const items = productsByCategory(c.slug);

  return (
    <>
      <PageHero eyebrow="Category" title={c.name}>
        {c.blurb}
      </PageHero>
      <div className="container-x py-12 sm:py-16">
        <nav className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Categories">
          <Link href="/catalog" className="min-h-[44px] shrink-0 rounded-full border-2 border-ink/15 bg-white px-5 py-2 font-display text-base font-bold uppercase tracking-wide hover:border-ink">
            All
          </Link>
          {categories.map((x) => (
            <Link
              key={x.slug}
              href={`/catalog/${x.slug}`}
              aria-current={x.slug === c.slug ? "page" : undefined}
              className={`min-h-[44px] shrink-0 rounded-full border-2 px-5 py-2 font-display text-base font-bold uppercase tracking-wide transition ${
                x.slug === c.slug ? "border-brand bg-brand text-white" : "border-ink/15 bg-white hover:border-ink"
              }`}
            >
              {x.name}
            </Link>
          ))}
        </nav>

        {items.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 4} />
            ))}
          </div>
        ) : (
          <div className={`mt-10 grid place-items-center rounded-[2rem] px-6 py-20 text-center ${c.tone}`}>
            <CategoryIcon slug={c.slug} size={72} />
            <h2 className="mt-5 font-display text-4xl font-extrabold uppercase italic">Ask about this range</h2>
            <p className="mt-3 max-w-md opacity-90">
              {c.name} is part of our range. Tell us what you need and we will share options and a quotation.
            </p>
            <Link href="/contact" className="btn btn-dark mt-7">
              Request a Quote
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
