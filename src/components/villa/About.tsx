import { motion } from "framer-motion";
import heroAsset from "@/assets/villa-hero.png.asset.json";
import nightAsset from "@/assets/gallery-8.png.asset.json";

const pills = [
  "Infinity Pool",
  "Private Lawn",
  "Sunset Views",
  "Lake Frontage",
  "Game Zone",
  "Kids Area",
  "Terrace",
  "15 Guests Max",
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={heroAsset.url}
              alt="Villa exterior with warm lighting"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/40 to-transparent" />
          </div>
          <div
            className="absolute -bottom-12 -right-6 w-[55%] aspect-[4/5] overflow-hidden border-[6px] border-deep hidden md:block"
          >
            <img
              src={nightAsset.url}
              alt="Villa illuminated at night"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="label mb-6">The Villa</div>
          <h2
            className="font-display text-foreground"
            style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}
          >
            A Retreat Unlike <br />
            <span className="italic text-gold">Any Other.</span>
          </h2>
          <p className="mt-8 text-[0.95rem] leading-[1.95] text-foreground/70">
            Nestled on the pristine shores of Pawna Lake, Waterfront Villa is Lonavala's
            most coveted private escape. Every corner has been curated to deliver one
            thing above all else — a sense of complete arrival.
          </p>
          <p className="mt-5 text-[0.95rem] leading-[1.95] text-foreground/70">
            Step beyond the gates and the world outside fades entirely. The infinity pool
            mirrors the sky. The lake stretches endlessly. The Sahyadri hills hold the
            horizon in quiet authority. This is not merely a place to stay — it is a
            place to genuinely pause.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {pills.map((p) => (
              <span
                key={p}
                className="border border-border px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-foreground/70"
              >
                {p}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
