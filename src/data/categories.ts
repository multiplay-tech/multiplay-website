export type CategorySlug =
  | "outdoor-play"
  | "multiplay-systems"
  | "outdoor-gym"
  | "indoor-play"
  | "gym-equipment"
  | "pool-slides"
  | "park-furniture"
  | "gym-accessories"
  | "sports-equipment"
  | "decorative-items"
  | "accessories-other";

export type Category = {
  slug: CategorySlug;
  name: string;
  short: string;
  blurb: string;
  image?: string;
  /** Tailwind classes for the colour block used when no photo exists yet */
  tone: string;
  /** Home page group this category belongs to */
  group: "Outdoor Playground" | "Indoor Playground" | "Outdoor Gym & Fitness" | "Park Furniture" | "Accessories & Other Equipment";
};

export const categories: Category[] = [
  {
    slug: "outdoor-play",
    name: "Outdoor Play Equipment",
    short: "Slides, swings, seesaws, spring riders and climbers.",
    blurb: "Individual outdoor play pieces for schools, parks and communities.",
    image: "/images/client-catalog/all-photos/asset-138.jpeg",
    tone: "bg-sky text-white",
    group: "Outdoor Playground",
  },
  {
    slug: "multiplay-systems",
    name: "Multiplay Systems",
    short: "Towers, slide combinations and themed play structures.",
    blurb: "Larger combined structures that put many activities in one footprint.",
    image: "/images/client-catalog/all-photos/asset-239.jpeg",
    tone: "bg-coral text-ink",
    group: "Outdoor Playground",
  },
  {
    slug: "outdoor-gym",
    name: "Outdoor Gym Equipment",
    short: "Open-air fitness stations for parks and communities.",
    blurb: "Outdoor fitness stations for cardio, strength, mobility and bodyweight exercise.",
    image: "/images/outdoor-gym/cross-walker.webp",
    tone: "bg-leaf text-white",
    group: "Outdoor Gym & Fitness",
  },
  {
    slug: "indoor-play",
    name: "Indoor Play Equipment",
    short: "Indoor play and soft play structures.",
    blurb: "Ask about indoor play installations and soft play configurations.",
    tone: "bg-sun text-ink",
    group: "Indoor Playground",
  },
  {
    slug: "gym-equipment",
    name: "Gym Equipment",
    short: "Strength, cardio, free weights and accessories for indoor gyms.",
    blurb: "Indoor gym equipment, strength stations, cardio machines, free weights and supporting accessories.",
    image: "/images/client-catalog/all-photos/asset-4.jpeg",
    tone: "bg-brand text-white",
    group: "Outdoor Gym & Fitness",
  },
  {
    slug: "pool-slides",
    name: "Swimming Pool Slides",
    short: "Slides for pools and water parks.",
    blurb: "Slides for swimming pools and water play areas.",
    tone: "bg-sky text-white",
    group: "Accessories & Other Equipment",
  },
  {
    slug: "park-furniture",
    name: "Park Furniture",
    short: "Benches and recreational furniture.",
    blurb: "Benches and seating for parks and public spaces.",
    image: "/images/client-catalog/all-photos/asset-65.jpeg",
    tone: "bg-leaf text-white",
    group: "Park Furniture",
  },
  {
    slug: "gym-accessories",
    name: "Gym Accessories",
    short: "Free weights, floor protection and training accessories.",
    blurb: "Supporting equipment and accessories for indoor gym spaces.",
    image: "/images/client-catalog/all-photos/asset-378.jpeg",
    tone: "bg-brand text-white",
    group: "Outdoor Gym & Fitness",
  },
  {
    slug: "sports-equipment",
    name: "Sports Equipment",
    short: "Court equipment and sports installations.",
    blurb: "Sports equipment for courts and recreation areas.",
    tone: "bg-sky text-white",
    group: "Accessories & Other Equipment",
  },
  {
    slug: "decorative-items",
    name: "Decorative Items",
    short: "Sculptures and decorative pieces for public spaces.",
    blurb: "Decorative sculptures and features for gardens, parks and public spaces.",
    image: "/images/client-catalog/decorative/decorative-27.jpeg",
    tone: "bg-coral text-ink",
    group: "Accessories & Other Equipment",
  },
  {
    slug: "accessories-other",
    name: "Accessories & Other Equipment",
    short: "Play accessories, decorative items and related materials.",
    blurb: "Playground components, gym flooring, fitness accessories, sports equipment and decorative pieces.",
    tone: "bg-ink-mute text-white",
    group: "Accessories & Other Equipment",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
