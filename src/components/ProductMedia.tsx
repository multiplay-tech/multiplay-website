import Image from "next/image";
import type { Product } from "@/data/products";

/** Studio shots sit on a clean panel; real-world photos fill the frame. */
export function ProductMedia({
  product,
  src,
  sizes,
  priority,
  className = "",
}: {
  product: Product;
  src?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const studio = product.shot === "studio";
  return (
    <div className={`relative overflow-hidden ${studio ? "bg-white" : "bg-ink-soft"} ${className}`}>
      <Image
        src={src ?? product.images[0]}
        alt={product.name}
        fill
        sizes={sizes}
        priority={priority}
        className={`transition-transform duration-700 group-hover:scale-105 ${studio ? "object-contain p-4" : "object-cover"}`}
      />
    </div>
  );
}
