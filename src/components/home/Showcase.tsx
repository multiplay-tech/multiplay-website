import Image from "next/image";
import { Reveal, SplitHeading, MaskReveal } from "../Motion";

const tiles = [
  { src: "/images/systems/tower-a.jpg", label: "Multiplay tower system", cls: "col-span-2 row-span-2" },
  { src: "/images/outdoor-play/merry-go-round.jpg", label: "Merry-go-round", cls: "col-span-1 row-span-2" },
  { src: "/images/systems/mushroom.jpg", label: "Mushroom canopy system", cls: "col-span-1 row-span-1" },
  { src: "/images/outdoor-play/merry-red.jpg", label: "Classic merry-go-round", cls: "col-span-1 row-span-1" },
  { src: "/images/systems/aeroplane.jpg", label: "Aeroplane play structure", cls: "col-span-2 row-span-1" },
  { src: "/images/systems/tower-b.jpg", label: "Tower system with tunnel slide", cls: "col-span-2 row-span-1" },
];

export function Showcase() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-brand">Project showcase</p>
        </Reveal>
        <SplitHeading text="Seen in the field" className="display-lg mt-3" />
        <Reveal>
          <p className="mt-4 max-w-xl text-ink/70">Equipment photographs supplied by Multiplay &amp; Equipments.</p>
        </Reveal>
        <div className="mt-10 grid auto-rows-[160px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 md:grid-cols-4">
          {tiles.map((t) => (
            <MaskReveal key={t.src} className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl ${t.cls}`}>
              <Image src={t.src} alt={t.label} fill sizes="(min-width:768px) 40vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-4 opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
                <span className="font-display text-xl font-bold uppercase italic text-white">{t.label}</span>
              </div>
            </MaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
