import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";
import { productsByCategory } from "@/data/products";
import { CategoryIcon } from "../CategoryIcon";
import { Reveal, SplitHeading } from "../Motion";

export function Categories() {
  return (
    <section className="relative bg-paper py-20 sm:py-28" aria-labelledby="explore-heading">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-brand">Explore our world</p>
        </Reveal>
        <SplitHeading
          text="One supplier. Every kind of play."
          className="display-lg mt-3 max-w-4xl"
          accent={{ words: ["play"], className: "text-brand" }}
        />
        <p id="explore-heading" className="sr-only">Product categories</p>
      </div>

      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-5 px-5 pb-6 sm:scroll-pl-8 lg:scroll-pl-[max(3rem,calc((100vw_-_1320px)/2_+_3rem))] sm:px-8 lg:px-[max(3rem,calc((100vw_-_1320px)/2_+_3rem))]">
        {categories.map((c, i) => {
          const count = productsByCategory(c.slug).length;
          return (
            <Reveal key={c.slug} delay={Math.min(i, 4) * 0.06} className="snap-start">
              <Link
                href={`/catalog/${c.slug}`}
                className="group relative flex h-[440px] w-[80vw] max-w-[360px] flex-col justify-end overflow-hidden rounded-[2rem] sm:h-[520px] sm:w-[340px]"
              >
                {c.image ? (
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="360px"
                    className={`transition-transform duration-700 group-hover:scale-110 ${
                      c.image.endsWith(".webp") ? "bg-white object-contain p-6" : "object-cover"
                    }`}
                  />
                ) : (
                  <div className={`absolute inset-0 grid place-items-center ${c.tone}`}>
                    <div className="opacity-30 transition-transform duration-700 group-hover:scale-125">
                      <CategoryIcon slug={c.slug} size={160} />
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="relative p-6 text-white">
                  <span className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur">
                    {count > 0 ? `${count} products` : "Catalogue coming soon"}
                  </span>
                  <h3 className="font-display text-3xl font-extrabold uppercase italic leading-none">{c.name}</h3>
                  <p className="mt-2 text-sm text-white/80">{c.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-display text-lg font-bold uppercase text-sun">
                    Explore <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
