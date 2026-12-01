"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade + rise on scroll into view. Renders static content for reduced-motion users. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered word-by-word heading reveal. The scroll trigger sits on the heading itself
 *  (not on the clipped words), so it fires reliably. */
export function SplitHeading({
  text,
  className,
  as = "h2",
  accent,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  /** words (lowercase compare) to colour with the accent class */
  accent?: { words: string[]; className: string };
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const isAccent = (w: string) => accent?.words.includes(w.toLowerCase().replace(/[^a-z&]/g, ""));
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      aria-label={text}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.06 }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span
            className={`inline-block ${isAccent(w) ? accent?.className : ""}`}
            variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.8, ease } } }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Wrap content to move it vertically at a different speed from scroll. */
export function Parallax({
  children,
  distance = 60,
  className,
}: {
  children: React.ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Image-mask style reveal (clip-path wipe) on scroll into view. */
export function MaskReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, ease }}
    >
      {children}
    </motion.div>
  );
}
