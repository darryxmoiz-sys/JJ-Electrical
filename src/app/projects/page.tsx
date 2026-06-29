import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectsSection from "@/components/ProjectsSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Recent Projects | JJ Electrical, Cranleigh Surrey",
  description:
    "Browse recent electrical projects completed by JJ Electrical across Surrey, West Sussex and London — garden lighting, consumer unit upgrades and indoor lighting.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Recent Projects"
        title="A few jobs,"
        titleItalic="finished."
        subtitle="A snapshot of recent garden lighting, consumer unit and indoor lighting projects across the region."
      />
      <ProjectsSection />
      <CTASection />
    </>
  );
}
