import { productBySource } from "./products";
import type { CategorySlug } from "./categories";

export type Solution = {
  slug: string;
  title: string;
  short: string;
  detail: string;
  image: string;
  categories: CategorySlug[];
};

export const solutions: Solution[] = [
  {
    slug: "schools",
    title: "School Playgrounds",
    short: "Play and activity areas for school grounds.",
    detail: "Tell us about your grounds and age groups. We will suggest suitable equipment from the catalogue and prepare a quotation.",
    image: productBySource("U544").images[0],
    categories: ["multiplay-systems", "outdoor-play"],
  },
  {
    slug: "residential",
    title: "Residential Societies",
    short: "Community play areas and outdoor fitness corners.",
    detail: "From a single play piece to a full community park, share your available space and we will help shortlist equipment.",
    image: productBySource("U171").images[0],
    categories: ["outdoor-play", "outdoor-gym", "park-furniture"],
  },
  {
    slug: "public-parks",
    title: "Public Parks & Municipal Spaces",
    short: "Play and fitness equipment for public spaces.",
    detail: "Combine multiplay structures and outdoor gym stations for parks and open recreational areas.",
    image: productBySource("U124").images[0],
    categories: ["multiplay-systems", "outdoor-gym", "park-furniture"],
  },
  {
    slug: "resorts-hotels",
    title: "Resorts & Hotels",
    short: "Play features for hospitality destinations.",
    detail: "Themed structures and pool slides to give guests of every age something to enjoy.",
    image: productBySource("U544").images[0],
    categories: ["multiplay-systems", "pool-slides"],
  },
  {
    slug: "commercial-play-zones",
    title: "Malls & Commercial Play Zones",
    short: "Indoor and outdoor attractions for commercial venues.",
    detail: "Share your venue type and footprint and we will discuss suitable play equipment.",
    image: productBySource("U171").images[0],
    categories: ["indoor-play", "multiplay-systems"],
  },
  {
    slug: "contractors-developers",
    title: "Contractors & Developers",
    short: "Project supply for builders and developers.",
    detail: "Send us your project requirements, including multiple categories in one enquiry, and we will respond with a quotation.",
    image: productBySource("U124").images[0],
    categories: ["outdoor-play", "outdoor-gym", "multiplay-systems"],
  },
];
