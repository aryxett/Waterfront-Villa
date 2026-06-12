import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/villa/Navbar";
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
import { FloatingCTA } from "@/components/villa/FloatingCTA";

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
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-deep text-foreground">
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
      <FloatingCTA />
    </main>
  );
}
