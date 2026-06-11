import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    q: "Woke up to the lake right outside the window. The infinity pool at sunrise is something I'll never forget.",
    a: "Aditya M. · Mumbai",
  },
  {
    q: "Celebrated our anniversary here and it exceeded every expectation. The sunset views are unreal.",
    a: "Priya & Rohan · Pune",
  },
  {
    q: "Perfect for a group getaway. Bonfire, pool, game zone — a night to remember.",
    a: "Sameer K. · Nashik",
  },
];

export function Testimonials() {
  return (
    <section className="bg-deep-2 px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <div className="label mb-5">Guest Stories</div>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}>
            Words from <span className="italic text-gold">our guests.</span>
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="border border-border bg-deep-2 p-9 transition-colors hover:border-gold"
            >
              <div className="mb-5 flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="font-display italic text-foreground/85 text-[1.15rem] leading-[1.6]">
                "{r.q}"
              </blockquote>
              <figcaption className="mt-7 text-[0.65rem] uppercase tracking-[0.25em] text-foreground/55">
                {r.a}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
