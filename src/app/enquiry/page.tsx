import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { EnquiryCart } from "@/components/EnquiryCart";

export const metadata: Metadata = {
  title: "Enquiry List",
  description: "Review your shortlisted products and send one combined quotation enquiry.",
  robots: { index: false },
};

export default function EnquiryPage() {
  return (
    <>
      <PageHero eyebrow="Enquiry list" title="Your shortlist">
        Adjust quantities, then send everything in a single enquiry. There is no checkout, as pricing is shared by quotation.
      </PageHero>
      <EnquiryCart />
    </>
  );
}
