import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/villa/Navbar";
import { LoadingScreen } from "@/components/villa/LoadingScreen";
import { Hero } from "@/components/villa/Hero";
import { Stats } from "@/components/villa/Stats";
import { About } from "@/components/villa/About";
import { Amenities } from "@/components/villa/Amenities";
import { Gallery } from "@/components/villa/Gallery";
import { Reels } from "@/components/villa/Reels";
import { Experiences } from "@/components/villa/Experiences";
import { AroundVilla } from "@/components/villa/AroundVilla";

import { Testimonials } from "@/components/villa/Testimonials";
import { Location } from "@/components/villa/Location";
import { Footer } from "@/components/villa/Footer";

import heroAsset from "@/assets/villa-hero.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Waterfront Villa — Where the Lake Meets Luxury" },
      {
        name: "description",
        content:
          "A private lakeview villa at Pawna Lake, Lonavala. Infinity pool, sunset views, and quiet luxury — two hours from Mumbai.",
      },
      { property: "og:title", content: "Waterfront Villa — Pawna Lake, Lonavala" },
      {
        property: "og:description",
        content: "A private lakeview villa crafted for those who seek more than a stay.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroAsset.url },
      { name: "twitter:image", content: heroAsset.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Waterfront Villa by Aashiyaanaa",
          description:
            "A private lakeview villa at Pawna Lake, Lonavala with infinity pool and sunset views.",
          image: heroAsset.url,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lonavala",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
          areaServed: "Pawna Lake, Lonavala",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-deep text-foreground">
      <LoadingScreen />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Amenities />
      <Gallery />
      <Reels />
      <Experiences />
      <AroundVilla />
      
      
      <Testimonials />
      <Location />
      <Footer />
      
    </main>
  );
}
