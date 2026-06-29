import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us | JJ Electrical, Cranleigh Surrey",
  description:
    "JJ Electrical is an electrical contractor based at 248 High Street, Cranleigh, Surrey, serving homeowners, landlords, developers and businesses across Surrey, West Sussex and London.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Local,"
        titleItalic="and reliable."
        subtitle="A bit more about who we work with, what we value, and where we cover."
      />
      <AboutSection />
      <CTASection />
    </>
  );
}
