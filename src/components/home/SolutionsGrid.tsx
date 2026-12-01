import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import { Reveal, SplitHeading } from "../Motion";

export function SolutionsGrid() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-brand">Solutions for every space</p>
        </Reveal>
        <SplitHeading text="Who we build for" className="display-lg mt-3" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <Link
                href={`/solutions#${s.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-ink sm:aspect-[5/6]"
              >
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className={`opacity-90 transition duration-700 group-hover:scale-110 ${s.image.endsWith(".webp") ? "bg-white object-contain p-10" : "object-cover"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-display text-3xl font-extrabold uppercase italic leading-none">{s.title}</h3>
                  <p className="mt-2 max-w-xs text-sm text-white/80">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-display text-lg font-bold uppercase text-sun">
                    View solution <ArrowUpRight size={20} />
                  </span>
                </div>
                <span className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-brand font-display text-xl font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
