import type { Metadata } from "next";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServicesPreview from "@/components/ServicesPreview";
import SpecialitiesSection from "@/components/SpecialitiesSection";
import ProjectsPreview from "@/components/ProjectsPreview";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "JJ Electrical | Electrical Contractor in Cranleigh, Surrey",
  description:
    "Professional electrical contractor based in Cranleigh, Surrey, serving Surrey, West Sussex and London. Installations, maintenance, testing, repairs, consumer units & garden lighting. Book online or call today.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <ServicesPreview />
      <SpecialitiesSection />
      <ProjectsPreview />
      <CTASection />
    </>
  );
}
