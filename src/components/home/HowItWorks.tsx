"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../Motion";

const steps = [
  ["Tell us about your space", "Share the type of site, location and rough size."],
  ["Explore suitable equipment", "Browse the catalogue and shortlist products into your enquiry list."],
  ["Discuss requirements", "We talk through your needs and the options that fit."],
  ["Receive a quotation", "You get a quotation for the products or project."],
  ["Proceed with your project", "Confirm the details and move ahead."],
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section className="bg-ink py-20 text-white sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow text-sun">How it works</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-lg mt-3">
                From idea to <span className="text-brand-light">quotation</span> in five steps
              </h2>
            </Reveal>
          </div>
        </div>
        <div ref={ref} className="relative lg:col-span-7">
          <div className="absolute bottom-6 left-[27px] top-6 w-1 rounded bg-white/15" aria-hidden />
          <motion.div
            aria-hidden
            className="absolute left-[27px] top-6 h-[calc(100%-3rem)] w-1 origin-top rounded bg-brand"
            style={reduce ? undefined : { scaleY }}
          />
          <ol className="space-y-10">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <Reveal delay={0.05} className="relative flex gap-6">
                  <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand font-display text-2xl font-extrabold">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-3xl font-bold uppercase italic leading-none">{t}</h3>
                    <p className="mt-2 text-white/70">{d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
