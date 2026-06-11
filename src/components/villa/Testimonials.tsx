import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    q: "One of the best views in lonavla. Neat and clean place.. the staff (neelam and kailash) was smiling and always helpful.. the play area for kids was great.. we had a great family weekend there. We'll surely go back soon.",
    a: "Urvi Goradia · Local Guide",
  },
  {
    q: "Amazing place, beautiful views. Had lots for fun and a wonderful time. Food and hospitality was superb. Game section also nice.",
    a: "Y M · Google Review",
  },
  {
    q: "Thankyou full team n staff of waterfront villa for making my stay a memorable day with my closed ones. Food was great, staff was very helpful n view n climate in villa was just u say cheery on cake. Thumbs up to it will visit again.",
    a: "Nitin Makhija · Google Review",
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
