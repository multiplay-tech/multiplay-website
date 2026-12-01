"use client";

import { Check, Plus } from "lucide-react";
import { useEnquiry } from "./EnquiryProvider";

export function AddToEnquiry({
  slug,
  variant = "outline",
  className = "",
}: {
  slug: string;
  variant?: "outline" | "solid";
  className?: string;
}) {
  const { add, has } = useEnquiry();
  const added = has(slug);
  const base =
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 font-display text-base font-bold uppercase tracking-wide transition-all active:scale-[0.97]";
  const style =
    variant === "solid"
      ? added
        ? "bg-leaf text-white"
        : "bg-brand text-white hover:bg-brand-dark"
      : added
        ? "border-2 border-leaf bg-leaf/10 text-leaf"
        : "border-2 border-ink text-ink hover:bg-ink hover:text-white";
  return (
    <button type="button" onClick={() => add(slug)} className={`${base} ${style} ${className}`} aria-live="polite">
      {added ? <Check size={18} /> : <Plus size={18} />}
      {added ? "Added · Add more" : "Request Quote"}
    </button>
  );
}
