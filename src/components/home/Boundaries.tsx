import Image from "next/image";
import { productBySource } from "@/data/products";
import Link from "next/link";
import { Parallax, Reveal, MaskReveal } from "../Motion";

export function Boundaries() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-36">
      <div aria-hidden className="pointer-events-none absolute -right-20 top-10 select-none font-display text-[22vw] font-bold   leading-none text-white/[0.04]">
        Play
      </div>
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-sun">Play has no boundaries</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mt-3">
              Every space deserves <span className="text-brand-light">a reason to move.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-lg text-white/75">
              We supply recreational equipment for very different environments, from school playgrounds and community parks to
              commercial play zones. Whatever the setting, the goal is the same: a space people want to spend time in.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Link href="/solutions" className="btn btn-red mt-8">
              See Solutions For Your Space
            </Link>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <MaskReveal className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
            <Parallax distance={30} className="absolute inset-[-8%]">
              <Image src={productBySource("U544").images[0]} alt={productBySource("U544").name} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            </Parallax>
          </MaskReveal>
          <Parallax distance={-50} className="absolute -bottom-10 -left-4 hidden w-[42%] sm:block">
            <div className="relative aspect-square overflow-hidden rounded-3xl border-8 border-ink shadow-lift">
              <Image src={productBySource("U171").images[0]} alt={productBySource("U171").name} fill sizes="25vw" className="object-cover" />
            </div>
          </Parallax>
          <Parallax distance={40} className="absolute -right-3 -top-8 hidden w-[28%] sm:block">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border-8 border-ink shadow-lift">
              <Image src={productBySource("U124").images[0]} alt={productBySource("U124").name} fill sizes="20vw" className="object-cover" />
            </div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
