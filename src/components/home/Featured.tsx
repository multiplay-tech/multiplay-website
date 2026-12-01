import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProducts, products } from "@/data/products";
import { ProductCard } from "../ProductCard";
import { Reveal, SplitHeading } from "../Motion";

export function Featured() {
  const featured = featuredProducts();
  const categories = ["multiplay-systems", "outdoor-play", "outdoor-gym", "gym-equipment", "park-furniture", "sports-equipment", "decorative-items", "gym-accessories"];
  const items = categories.map((category) => featured.find((p) => p.category === category)
    ?? products.find((p) => p.category === category)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-x flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <Reveal>
            <p className="eyebrow text-brand">Featured products</p>
          </Reveal>
          <SplitHeading text="From our catalogue" className="display-lg mt-3" />
        </div>
        <Reveal>
          <Link href="/catalog" className="btn btn-dark">
            Full Catalog <ArrowRight size={20} />
          </Link>
        </Reveal>
      </div>
      <div className="no-scrollbar mt-10 flex snap-x gap-5 overflow-x-auto scroll-pl-5 px-5 pb-6 sm:scroll-pl-8 lg:scroll-pl-[max(3rem,calc((100vw_-_1320px)/2_+_3rem))] sm:px-8 lg:px-[max(3rem,calc((100vw_-_1320px)/2_+_3rem))]">
        {items.map((p) => (
          <div key={p.slug} className="w-[82vw] max-w-[380px] shrink-0 snap-start sm:w-[380px]">
            <Reveal className="h-full">
              <ProductCard product={p} />
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
