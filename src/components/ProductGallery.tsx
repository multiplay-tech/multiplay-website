"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";

export function ProductGallery({ product }: { product: Product }) {
  const [i, setI] = useState(0);
  const studio = product.shot === "studio";
  return (
    <div>
      <div className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] ${studio ? "bg-white" : "bg-ink-soft"}`}>
        <Image
          src={product.images[i]}
          alt={product.name}
          fill
          priority
          sizes="(min-width:1024px) 55vw, 100vw"
          className={studio ? "object-contain p-8" : "object-cover"}
        />
      </div>
      {product.images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {product.images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setI(idx)}
              aria-label={`Show image ${idx + 1}`}
              aria-current={idx === i}
              className={`relative h-20 w-24 overflow-hidden rounded-xl border-2 ${idx === i ? "border-brand" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <Image src={src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
