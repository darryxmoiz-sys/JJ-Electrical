import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesSection from "@/components/ServicesSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Electrical Services | JJ Electrical, Cranleigh Surrey",
  description:
    "Electrical installations, maintenance, testing, repairs and consumer unit upgrades across Surrey, West Sussex and London. Domestic and commercial electrical contractor.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Six services."
        titleItalic="One standard."
        subtitle="From a single fault-find to a full installation — every job is carried out properly, tested, and documented."
      />
      <ServicesSection />
      <CTASection />
    </>
  );
}
