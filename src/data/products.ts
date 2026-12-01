import type { CategorySlug } from "./categories";

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory?: string;
  /** One neutral line describing what is visible in the photo */
  short: string;
  description: string;
  images: string[];
  /** Only fill these when the client confirms them. Empty => "shared with quotation". */
  specs?: { label: string; value: string }[];
  featured?: boolean;
  /** "photo" = installed/outdoor photo, "studio" = white-background product shot */
  shot: "photo" | "studio";
  sku?: string;
  variants?: string[];
  /** Original client asset location; used for catalog traceability. */
  sourceAsset?: string;
};

const quoteNote =
  "Dimensions, materials, colour options and pricing are shared with your quotation.";

const originalProducts: Product[] = [
  {
    slug: "multiplay-tower-system-a",
    name: "Multiplay Tower System",
    category: "multiplay-systems",
    short: "Multi-tower structure with several slides and roofed platforms.",
    description: `A large multiplay structure with multiple towers, roofed platforms and a mix of straight and tube slides. ${quoteNote}`,
    images: ["/images/systems/tower-a.jpg", "/images/systems/tower-c.jpg"],
    featured: true,
    shot: "photo",
  },
  {
    slug: "multiplay-tower-system-b",
    name: "Multiplay Tower System with Tunnel Slide",
    category: "multiplay-systems",
    short: "Tower system with a striped tunnel slide and twin chutes.",
    description: `A multiplay tower system featuring a long striped tunnel slide alongside additional chute slides. ${quoteNote}`,
    images: ["/images/systems/tower-b.jpg"],
    shot: "photo",
  },
  {
    slug: "mushroom-canopy-play-system",
    name: "Mushroom Canopy Play System",
    category: "multiplay-systems",
    short: "Compact play structure with canopy roof, climbing panel and tube slide.",
    description: `A compact multiplay structure with a mushroom-style canopy, climbing panel and a tube slide. ${quoteNote}`,
    images: ["/images/systems/mushroom.jpg"],
    featured: true,
    shot: "photo",
  },
  {
    slug: "aeroplane-play-structure",
    name: "Aeroplane Play Structure",
    category: "multiplay-systems",
    short: "Themed aeroplane structure with slides.",
    description: `A themed play structure shaped like an aeroplane, with slides. ${quoteNote}`,
    images: ["/images/systems/aeroplane.jpg"],
    featured: true,
    shot: "photo",
  },
  {
    slug: "garden-slide",
    name: "Garden Slide",
    category: "outdoor-play",
    short: "Free-standing slide with ladder access.",
    description: `A free-standing slide with a ladder and a smooth chute. ${quoteNote}`,
    images: ["/images/outdoor-play/slide.jpg"],
    shot: "studio",
  },
  {
    slug: "merry-go-round",
    name: "Merry-Go-Round",
    category: "outdoor-play",
    short: "Colourful rotating platform with seating and handrails.",
    description: `A rotating merry-go-round with seating and handrails. ${quoteNote}`,
    images: ["/images/outdoor-play/merry-go-round.jpg", "/images/outdoor-play/merry-red.jpg"],
    featured: true,
    shot: "photo",
  },
  {
    slug: "duck-rocker",
    name: "Duck Rocker Seesaw",
    category: "outdoor-play",
    short: "Seesaw with duck-shaped seats.",
    description: `A seesaw-style rocker with duck-shaped seats for younger children. ${quoteNote}`,
    images: ["/images/outdoor-play/duck-rocker.jpg"],
    shot: "studio",
  },
  {
    slug: "multi-seat-seesaw",
    name: "Multi-Seat Seesaw",
    category: "outdoor-play",
    short: "Seesaw with multiple seats on a central pivot.",
    description: `A multi-seat seesaw with handles and a central pivot. ${quoteNote}`,
    images: ["/images/outdoor-play/seesaw.jpg"],
    shot: "studio",
  },
  {
    slug: "double-swing-set",
    name: "Double Swing Set",
    category: "outdoor-play",
    short: "Arched-frame swing set with two seats.",
    description: `A swing set with an arched frame and two swing seats. ${quoteNote}`,
    images: ["/images/outdoor-play/swing.jpg"],
    shot: "studio",
  },
  {
    slug: "spring-rider-horse",
    name: "Spring Rider (Horse)",
    category: "outdoor-play",
    short: "Spring-mounted horse rider.",
    description: `A spring-mounted rider in the shape of a horse. ${quoteNote}`,
    images: ["/images/outdoor-play/horse-rider.jpg"],
    shot: "studio",
  },
  {
    slug: "cross-walker-station",
    name: "Cross Walker Station",
    category: "outdoor-gym",
    short: "Standing walker station with handles and foot platforms.",
    description: `An outdoor fitness station with handles and foot platforms. ${quoteNote}`,
    images: ["/images/outdoor-gym/cross-walker.webp"],
    featured: true,
    shot: "studio",
  },
  {
    slug: "cross-trainer-station",
    name: "Cross Trainer Station",
    category: "outdoor-gym",
    short: "Outdoor cross trainer with handles and pedals.",
    description: `An outdoor cross trainer station with handles and pedals. ${quoteNote}`,
    images: ["/images/outdoor-gym/cross-trainer.jpg"],
    shot: "studio",
  },
  {
    slug: "seated-exercise-station",
    name: "Seated Exercise Station",
    category: "outdoor-gym",
    short: "Single-post station with a seat and lever arm.",
    description: `A single-post outdoor exercise station with a seat and lever arm. ${quoteNote}`,
    images: ["/images/outdoor-gym/seated.webp"],
    shot: "studio",
  },
  {
    slug: "seated-trainer-station",
    name: "Seated Trainer Station",
    category: "outdoor-gym",
    short: "Seated outdoor trainer with backrest and handles.",
    description: `A seated outdoor training station with a backrest and handles. ${quoteNote}`,
    images: ["/images/outdoor-gym/seated-trainer.jpg"],
    shot: "studio",
  },
  {
    slug: "arm-exercise-station",
    name: "Arm Exercise Station",
    category: "outdoor-gym",
    short: "Post-mounted station with triangular handles.",
    description: `A post-mounted outdoor station with triangular handles. ${quoteNote}`,
    images: ["/images/outdoor-gym/arm-station.webp"],
    shot: "studio",
  },
  {
    slug: "horizontal-bar-set",
    name: "Horizontal Bar Set",
    category: "outdoor-gym",
    short: "Outdoor bars at different heights.",
    description: `A set of horizontal bars at different heights for outdoor use. ${quoteNote}`,
    images: ["/images/outdoor-gym/bars.jpg"],
    shot: "photo",
  },
];

// The source images remain in Product info. Client-identified records point to
// curated public copies and retain their original path for auditing.
import clientProducts from "./client-identified.json";

const importedProducts = clientProducts as Product[];
export const products: Product[] = [...originalProducts, ...importedProducts];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsByCategory = (slug: string) => products.filter((p) => p.category === slug);
export const featuredProducts = () => products.filter((p) => p.featured);
export const relatedProducts = (p: Product, n = 4) =>
  [...products.filter((x) => x.category === p.category && x.slug !== p.slug),
   ...products.filter((x) => x.category !== p.category)].slice(0, n);
