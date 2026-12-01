import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { Featured } from "@/components/home/Featured";
import { Boundaries } from "@/components/home/Boundaries";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { Showcase } from "@/components/home/Showcase";
import { WhyUs } from "@/components/home/WhyUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FinalCta } from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Featured />
      <Boundaries />
      <SolutionsGrid />
      <Showcase />
      <WhyUs />
      <HowItWorks />
      <FinalCta />
    </>
  );
}
