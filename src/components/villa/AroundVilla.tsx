import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const places = [
  { n: "01", name: "Tiger Point", desc: "Cliff-edge sunrise viewpoint over the valley", time: "~45 MIN", image: "/media/tiger_point.png" },
  { n: "02", name: "Bhushi Dam", desc: "Monsoon step-waterfall, busiest in the rains", time: "~40 MIN", image: "/media/bhushi_dam.png" },
  { n: "03", name: "Lonavala Lake", desc: "Calm lakeside walks and photo stops", time: "~35 MIN", image: "/media/lonavala_lake.png" },
  { n: "04", name: "Wet 'n' Joy Water Park", desc: "Day-out water rides for families", time: "~50 MIN", image: "/media/wet_n_joy.png" },
  { n: "05", name: "Karla Caves", desc: "2,000-year-old rock-cut Buddhist caves", time: "~40 MIN", image: "/media/karla_caves.png" },
  { n: "06", name: "Lohagad Fort", desc: "Trek to a hilltop Maratha fort", time: "~25 MIN", image: "/media/lohagad_fort.png" },
];

export function AroundVilla() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="around" className="bg-deep-2 px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <div className="label mb-5">Around the Villa</div>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}>
            Everything Lonavala is known for, <span className="italic text-gold">minutes away.</span>
          </h2>
          <p className="mt-5 text-[0.9rem] text-foreground/60">
            Ranked by how close they are to your door. Hover over locations to explore them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 lg:gap-16 items-start">
          {/* Left Column - Locations (70% on desktop) */}
          <div className="lg:col-span-7 border-t border-border/60">
            {places.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
                className={`group grid grid-cols-12 items-center gap-4 border-b border-border/60 py-8 cursor-pointer transition-all duration-300 relative ${
                  activeIndex === i ? "bg-deep/40 px-4 -mx-4 border-b-gold/30" : "hover:bg-deep/15"
                }`}
              >
                {/* Visual Indicator Line for active item */}
                {activeIndex === i && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-gold"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                <div className={`col-span-1 text-[0.7rem] tracking-[0.25em] transition-colors duration-300 ${activeIndex === i ? "text-gold font-medium" : "text-gold/60"}`}>
                  {p.n}
                </div>
                <div className={`col-span-11 md:col-span-3 font-display text-[1.5rem] md:text-[1.8rem] transition-colors duration-300 ${activeIndex === i ? "text-gold" : "text-foreground group-hover:text-gold"}`}>
                  {p.name}
                </div>
                <div className="col-span-12 md:col-span-6 text-[0.9rem] text-foreground/65">
                  {p.desc}
                  
                  {/* Expandable Mobile/Tablet inline image */}
                  <AnimatePresence>
                    {activeIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden lg:hidden"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-full aspect-[16/9] object-cover rounded-xl border border-gold/20 shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="col-span-12 md:col-span-2 text-right text-[0.7rem] uppercase tracking-[0.25em] text-foreground/50 group-hover:text-foreground/75 transition-colors">
                  {p.time}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column - Sticky Desktop Image Container (30% on desktop) */}
          <div className="hidden lg:block lg:col-span-3 sticky top-32">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border/40 bg-deep/50 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] group/card">
              {/* Outer Golden Border Glow */}
              <div className="absolute inset-0 border border-gold/15 rounded-2xl pointer-events-none z-10 transition-colors duration-500 group-hover/card:border-gold/30" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <img
                    src={places[activeIndex].image}
                    alt={places[activeIndex].name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                  />
                  
                  {/* Cinematic overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/10 to-transparent opacity-90" />
                  
                  {/* Place Details Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col gap-2">
                    <span className="text-[0.65rem] uppercase tracking-[0.25em] text-gold font-medium">
                      {places[activeIndex].time} Away
                    </span>
                    <h3 className="font-display text-[1.6rem] text-foreground leading-tight">
                      {places[activeIndex].name}
                    </h3>
                    <p className="text-[0.8rem] text-foreground/70 leading-relaxed font-sans font-light">
                      {places[activeIndex].desc}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

