import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LightingOutdoorSection from "@/components/LightingOutdoorSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Garden Lighting & Outdoor Power | JJ Electrical, Surrey",
  description:
    "Garden lighting, outdoor power, downlight installation and exterior lighting across Surrey, West Sussex and London. A speciality of JJ Electrical, Cranleigh.",
};

export default function LightingOutdoorPage() {
  return (
    <>
      <PageHero
        eyebrow="Specialities"
        title="Lighting &"
        titleItalic="outdoor power."
        subtitle="Two of the areas we're asked about most — and two we take particular care over."
      />
      <LightingOutdoorSection />
      <CTASection />
    </>
  );
}
