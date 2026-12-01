import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Motion";
import { solutions } from "@/data/solutions";
import { getCategory } from "@/data/categories";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Play and fitness equipment solutions for schools, residential societies, parks, resorts, commercial play zones and developers.",
};

const projectTypeFor: Record<string, string> = {
  schools: "School playground",
  residential: "Residential society",
  "public-parks": "Public park / municipal",
  "resorts-hotels": "Resort or hotel",
  "commercial-play-zones": "Mall / commercial play zone",
  "contractors-developers": "Contractor / developer project",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Solutions" title="Equipment for every kind of space">
        Choose the setting closest to yours. Explore the related categories, then contact us to plan your requirements.
      </PageHero>
      <div className="container-x space-y-20 py-16 sm:space-y-28 sm:py-24">
        {solutions.map((s, i) => (
          <section key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <Reveal className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className={s.image.endsWith(".webp") ? "bg-white object-contain p-10" : "object-cover"}
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <span className="eyebrow text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="display-md mt-2">{s.title}</h2>
              <p className="mt-4 max-w-lg text-lg text-ink/75">{s.detail}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.categories.map((slug) => (
                  <Link
                    key={slug}
                    href={`/catalog/${slug}`}
                    className="inline-flex min-h-[44px] items-center rounded-full border-2 border-ink/15 bg-white px-4 text-sm font-semibold transition hover:border-brand hover:text-brand"
                  >
                    {getCategory(slug)?.name}
                  </Link>
                ))}
              </div>
              <Link href={`/contact?type=${encodeURIComponent(projectTypeFor[s.slug])}`} className="btn btn-red mt-7">
                Enquire For This Space <ArrowRight size={20} />
              </Link>
            </Reveal>
          </section>
        ))}
        <section id="fitness" className="scroll-mt-28 rounded-[2rem] bg-leaf p-8 text-white sm:p-12">
          <h2 className="display-md">Outdoor fitness areas</h2>
          <p className="mt-3 max-w-xl text-white/90">Planning an open-air gym for a park, society or campus? Browse our outdoor gym stations and shortlist what you need.</p>
          <Link href="/catalog/outdoor-gym" className="btn btn-dark mt-6">View Outdoor Gym Equipment</Link>
        </section>
      </div>
    </>
  );
}
