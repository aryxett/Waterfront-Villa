import { motion } from "framer-motion";

const items = [
  {
    n: "01",
    t: "Sunset Watch",
    d: "Nothing compares to watching Pawna Lake turn liquid gold as the sun disappears behind the Sahyadris.",
  },
  {
    n: "02",
    t: "Bonfire Nights",
    d: "Gather under a canopy of stars on the private lawn. An evening that turns strangers into memories.",
  },
  {
    n: "03",
    t: "Infinity Pool Mornings",
    d: "Start your day with a quiet swim as morning mist lifts off the lake.",
  },
  {
    n: "04",
    t: "Private Celebrations",
    d: "Birthdays, anniversaries, corporate offsites — the villa reshapes itself around your occasion.",
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="bg-deep px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <div className="label mb-5">Experiences</div>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}>
            Moments that <span className="italic text-gold">linger.</span>
          </h2>
        </div>

        <div className="grid gap-[1px] bg-border md:grid-cols-2">
          {items.map((it, i) => (
            <motion.div
              key={it.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative overflow-hidden bg-deep p-10 transition-colors hover:bg-deep-2 lg:p-14"
            >
              <span className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-gold transition-transform duration-500 group-hover:scale-y-100" />
              <div className="font-display text-foreground/20 text-[3.5rem] leading-none">
                {it.n}
              </div>
              <div className="mt-5 h-[2px] w-10 bg-gold" />
              <h3 className="mt-5 font-display font-bold text-gold text-[1.7rem]">{it.t}</h3>

              <p className="mt-4 max-w-md text-[0.9rem] leading-[1.85] text-foreground/65">
                {it.d}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
