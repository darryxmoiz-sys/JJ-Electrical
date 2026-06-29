import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import MobileCTABar from "@/components/MobileCTABar";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JJ Electrical | Electrical Contractor in Cranleigh, Surrey",
    template: "%s | JJ Electrical",
  },
  description:
    "JJ Electrical is a professional electrical contractor based in Cranleigh, Surrey, serving Surrey, West Sussex and London. Installations, maintenance, testing, repairs, consumer unit upgrades and garden lighting.",
  keywords: [
    "electrician Cranleigh",
    "electrician Surrey",
    "electrician West Sussex",
    "electrical contractor Surrey",
    "consumer unit upgrade Surrey",
    "garden lighting Surrey",
    "electrical testing Surrey",
    "electrician London",
  ],
  openGraph: {
    title: "JJ Electrical | Electrical Contractor in Cranleigh, Surrey",
    description:
      "Professional electrical installation, maintenance, testing and repair services across Surrey, West Sussex and London.",
    type: "website",
    locale: "en_GB",
    url: "https://www.jjelectrical2020.com",
    siteName: "JJ Electrical",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "JJ Electrical" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JJ Electrical",
    description: "Electrical contractor serving Surrey, West Sussex and London.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${instrument.variable} ${inter.variable} ${jbmono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#F5F3EF" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Electrician",
              name: "JJ Electrical",
              image: "https://www.jjelectrical2020.com/og-image.jpg",
              url: "https://www.jjelectrical2020.com",
              telephone: "+447809254213",
              address: {
                "@type": "PostalAddress",
                streetAddress: "248 High Street",
                addressLocality: "Cranleigh",
                addressRegion: "Surrey",
                postalCode: "GU6 8RL",
                addressCountry: "GB",
              },
              areaServed: [
                { "@type": "AdministrativeArea", name: "Surrey" },
                { "@type": "AdministrativeArea", name: "West Sussex" },
                { "@type": "AdministrativeArea", name: "London" },
              ],
              priceRange: "££",
              sameAs: [],
            }),
          }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
        <MobileCTABar />
      </body>
    </html>
  );
}
