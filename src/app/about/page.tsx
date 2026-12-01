import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Parallax, Reveal } from "@/components/Motion";
import { categories } from "@/data/categories";
import { site } from "@/data/site";
import { solutions } from "@/data/solutions";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: playground, outdoor gym and recreational equipment for schools, parks, societies, resorts and commercial spaces.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Equipment for play, fitness and recreation">
        {site.name} supplies recreational and fitness equipment for institutions and communities.
      </PageHero>

      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 className="display-md">What we do</h2>
          <p className="mt-5 text-lg text-ink/75">
            Multiplay &amp; Equipments supplies indoor and outdoor children&rsquo;s playground systems, slides, swings, climbers, play accessories,
            outdoor gym and fitness equipment, park benches, decorative items and related products.
          </p>
          <p className="mt-4 text-lg text-ink/75">
            Our customers include schools, parks, residential societies, builders, resorts and commercial play areas. We support both
            individual product requirements and complete playground and fitness projects.
          </p>
          <Link href="/contact" className="btn btn-red mt-8">Discuss Your Project</Link>
        </Reveal>
        <div className="relative lg:col-span-6">
          <Parallax distance={24}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
              <Image src="/images/systems/tower-c.jpg" alt="Multiplay tower system with multiple slides" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Parallax>
          <Image src="/images/brand/logo-round.jpeg" alt="" width={140} height={140} className="absolute -bottom-8 -left-4 h-28 w-28 rounded-full border-8 border-paper shadow-lift sm:h-36 sm:w-36" />
        </div>
      </section>

      <section className="bg-ink py-20 text-white">
        <div className="container-x">
          <h2 className="display-md">Our range</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/catalog/${c.slug}`} className="block h-full rounded-2xl bg-white/5 p-5 transition hover:bg-brand">
                  <h3 className="font-display text-2xl font-bold uppercase italic leading-tight">{c.name}</h3>
                  <p className="mt-2 text-sm text-white/70">{c.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-20">
        <h2 className="display-md">Industries we serve</h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions#${s.slug}`} className="inline-flex min-h-[48px] items-center rounded-full bg-white px-6 font-display text-xl font-bold uppercase italic ring-1 ring-ink/10 transition hover:bg-sun">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand py-20 text-white">
        <div className="container-x text-center">
          <h2 className="display-lg mx-auto max-w-3xl">Planning a play or fitness space?</h2>
          <Link href="/contact" className="btn btn-dark mt-8">Request a Quote</Link>
        </div>
      </section>
    </>
  );
}
