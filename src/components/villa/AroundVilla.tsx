import { motion } from "framer-motion";

const places = [
  { n: "01", name: "Tiger Point", desc: "Cliff-edge sunrise viewpoint over the valley", time: "~45 MIN" },
  { n: "02", name: "Bhushi Dam", desc: "Monsoon step-waterfall, busiest in the rains", time: "~40 MIN" },
  { n: "03", name: "Lonavala Lake", desc: "Calm lakeside walks and photo stops", time: "~35 MIN" },
  { n: "04", name: "Wet 'n' Joy Water Park", desc: "Day-out water rides for families", time: "~50 MIN" },
  { n: "05", name: "Karla Caves", desc: "2,000-year-old rock-cut Buddhist caves", time: "~40 MIN" },
  { n: "06", name: "Lohagad Fort", desc: "Trek to a hilltop Maratha fort", time: "~25 MIN" },
];

export function AroundVilla() {
  return (
    <section id="around" className="bg-deep-2 px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <div className="label mb-5">Around the Villa</div>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}>
            Everything Lonavala is known for, <span className="italic text-gold">minutes away.</span>
          </h2>
          <p className="mt-5 text-[0.9rem] text-foreground/60">
            Ranked by how close they are to your door.
          </p>
        </div>

        <div className="border-t border-border">
          {places.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group grid grid-cols-12 items-center gap-4 border-b border-border py-8 transition-colors hover:bg-deep-2"
            >
              <div className="col-span-1 text-[0.7rem] tracking-[0.25em] text-gold">{p.n}</div>
              <div className="col-span-11 md:col-span-3 font-display text-[1.5rem] md:text-[1.8rem] text-foreground transition-colors group-hover:text-gold">
                {p.name}
              </div>
              <div className="col-span-12 md:col-span-6 text-[0.9rem] text-foreground/65">
                {p.desc}
              </div>
              <div className="col-span-12 md:col-span-2 text-right text-[0.7rem] uppercase tracking-[0.25em] text-foreground/70">
                {p.time}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
