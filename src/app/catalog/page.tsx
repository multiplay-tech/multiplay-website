import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Browse outdoor play equipment, multiplay systems and outdoor gym equipment. Shortlist products and request a quotation.",
};

export default function CatalogPage() {
  return (
    <>
      <PageHero eyebrow="Catalog" title="Find the right equipment">
        Browse by category, shortlist what you like and send us one combined enquiry. Pricing and specifications are shared with your quotation.
      </PageHero>
      <CatalogBrowser />
    </>
  );
}
