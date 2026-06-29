import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import MapSection from "@/components/MapSection";

export const metadata: Metadata = {
  title: "Contact Us | JJ Electrical, Cranleigh Surrey",
  description:
    "Get in touch with JJ Electrical. Call 07809 254213 or book online. Based at 248 High Street, Cranleigh, Surrey, covering Surrey, West Sussex and London.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Book online,"
        titleItalic="or call."
        subtitle="Whichever's easier — we'll confirm your appointment and get the job booked in."
      />
      <ContactSection />
      <FAQSection />
      <MapSection />
    </>
  );
}
