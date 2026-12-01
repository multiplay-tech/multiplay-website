import { Armchair, Blocks, Dumbbell, Footprints, Waves, Wrench, type LucideIcon } from "lucide-react";
import type { CategorySlug } from "@/data/categories";

const icons: Record<CategorySlug, LucideIcon> = {
  "outdoor-play": Footprints,
  "multiplay-systems": Blocks,
  "outdoor-gym": Dumbbell,
  "indoor-play": Blocks,
  "gym-equipment": Dumbbell,
  "pool-slides": Waves,
  "park-furniture": Armchair,
  "gym-accessories": Wrench,
  "sports-equipment": Waves,
  "decorative-items": Blocks,
  "accessories-other": Wrench,
};

export function CategoryIcon({ slug, size = 48 }: { slug: CategorySlug; size?: number }) {
  const Icon = icons[slug];
  return <Icon size={size} strokeWidth={1.6} aria-hidden />;
}
