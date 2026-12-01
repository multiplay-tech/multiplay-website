"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const lines = ["Building Spaces", "Where Play", "Comes Alive."];

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
      <motion.div style={reduce ? undefined : { y: bgY }} className="absolute inset-0 -z-20 scale-110">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
      <div className="grain absolute inset-0 -z-10 opacity-20 mix-blend-overlay" />
      <div className="container-x pb-28 pt-36 sm:pb-32">
        <motion.p
          className="eyebrow mb-5 text-sun"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          {site.tagline}
        </motion.p>
        <h1 className="display-xl max-w-5xl" aria-label="Building Spaces Where Play Comes Alive.">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.06em]" aria-hidden>
              <motion.span
                className={`block ${i === 1 ? "text-sun" : ""}`}
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.12 }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.7 }}
        >
          Playground, outdoor gym and recreational equipment for schools, parks, housing societies, resorts and commercial play
          zones.
        </motion.p>
        <motion.div
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.85 }}
        >
          <Link href="/catalog" className="btn btn-red">
            Explore Our Equipment <ArrowRight size={20} />
          </Link>
          <Link href="/contact" className="btn btn-ghost text-white">
            Build Your Playground
          </Link>
        </motion.div>
      </div>

      <motion.div style={reduce ? undefined : { opacity: fade }} className="absolute inset-x-0 bottom-6 flex justify-center" aria-hidden>
        <div className="flex h-12 w-7 justify-center rounded-full border-2 border-white/60 pt-2">
          <span className="h-2 w-1.5 animate-scrollcue rounded-full bg-white" />
        </div>
      </motion.div>
    </section>
  );
}
