import { Dumbbell, Handshake, LayoutGrid, MapPinned, MessagesSquare } from "lucide-react";
import { Reveal, SplitHeading } from "../Motion";

const points = [
  { icon: LayoutGrid, title: "A diverse product range", text: "Playground, multiplay, outdoor gym and more, sourced from one supplier.", tone: "bg-sky text-white" },
  { icon: MapPinned, title: "Solutions for different spaces", text: "Schools, societies, parks, resorts and commercial venues.", tone: "bg-sun text-ink" },
  { icon: Dumbbell, title: "Play and fitness together", text: "Children's play and adult fitness equipment under one roof.", tone: "bg-leaf text-white" },
  { icon: Handshake, title: "Project-based supply", text: "Enquire for a single item or for a complete play or fitness area.", tone: "bg-coral text-ink" },
  { icon: MessagesSquare, title: "Consultation and enquiry support", text: "Share your space and requirements and we will respond with a quotation.", tone: "bg-brand text-white" },
];

export function WhyUs() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-brand">Why Multiplay &amp; Equipments</p>
        </Reveal>
        <SplitHeading text="Built around your project" className="display-lg mt-3" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.07} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <div className={`flex h-full min-h-[240px] flex-col justify-between rounded-3xl p-7 ${p.tone}`}>
                <p.icon size={40} strokeWidth={1.6} aria-hidden />
                <div className="mt-10">
                  <h3 className="font-display text-3xl font-extrabold uppercase italic leading-none">{p.title}</h3>
                  <p className="mt-3 max-w-sm opacity-85">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
