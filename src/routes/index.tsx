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
      { title: "Waterfront Villa — Luxury Lakeview Villa at Pawna Lake, Lonavala" },
      {
        name: "description",
        content:
          "Book Waterfront Villa, a private luxury lakeview villa at Pawna Lake, Lonavala. Infinity pool, sunset views, private lawn & game zone — perfect weekend getaway 2 hours from Mumbai & Pune.",
      },
      {
        name: "keywords",
        content:
          "Pawna Lake villa, Lonavala villa, lakeview villa Lonavala, luxury villa Pawna, villa with infinity pool Lonavala, private villa Pawna Lake, weekend getaway Mumbai, villa booking Lonavala, Waterfront Villa",
      },
      { property: "og:title", content: "Waterfront Villa — Luxury Lakeview Villa at Pawna Lake" },
      {
        property: "og:description",
        content:
          "A private lakeview villa with infinity pool and sunset views at Pawna Lake, Lonavala. Two hours from Mumbai.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroAsset.url },
      { property: "og:image:alt", content: "Waterfront Villa overlooking Pawna Lake at twilight" },
      { name: "twitter:title", content: "Waterfront Villa — Luxury Lakeview Villa at Pawna Lake" },
      {
        name: "twitter:description",
        content:
          "A private lakeview villa with infinity pool and sunset views at Pawna Lake, Lonavala.",
      },
      { name: "twitter:image", content: heroAsset.url },
      { name: "twitter:image:alt", content: "Waterfront Villa overlooking Pawna Lake at twilight" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          "@id": "/#villa",
          name: "Waterfront Villa",
          alternateName: "Waterfront Villa by Aashiyaanaa",
          description:
            "A private luxury lakeview villa at Pawna Lake, Lonavala with infinity pool, sunset views, private lawn, and game zone.",
          image: [heroAsset.url],
          url: "/",
          priceRange: "₹₹₹",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lonavala",
            addressRegion: "Maharashtra",
            postalCode: "410406",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 18.7345,
            longitude: 73.4863,
          },
          areaServed: ["Pawna Lake", "Lonavala", "Mumbai", "Pune"],
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Infinity Pool", value: true },
            { "@type": "LocationFeatureSpecification", name: "Private Lawn", value: true },
            { "@type": "LocationFeatureSpecification", name: "Game Zone", value: true },
            { "@type": "LocationFeatureSpecification", name: "Terrace Lounge", value: true },
            { "@type": "LocationFeatureSpecification", name: "Kids Play Area", value: true },
            { "@type": "LocationFeatureSpecification", name: "Premium Interiors", value: true },
          ],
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
