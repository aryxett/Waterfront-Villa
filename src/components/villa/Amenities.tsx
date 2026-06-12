import { motion } from "framer-motion";
import { Waves, Trees, Gamepad2, Sunset, Baby, Sofa } from "lucide-react";

const items = [
  { icon: Waves, title: "Infinity Pool", line: "The horizon is your edge." },
  { icon: Trees, title: "Private Lawn", line: "Space to breathe, room to gather." },
  { icon: Gamepad2, title: "Game Zone", line: "Where evenings refuse to end." },
  { icon: Sunset, title: "Terrace Lounge", line: "360° of nothing but nature." },
  { icon: Baby, title: "Kids Play Area", line: "Joy, untethered." },
  { icon: Sofa, title: "Premium Interiors", line: "Crafted for comfort, designed to impress." },
];

export function Amenities() {
  return (
    <section id="amenities" className="bg-deep-2 px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <div className="label mb-5">Amenities</div>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}>
            Every Detail, <span className="italic text-gold">Considered.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t-2 border-l-2 border-gold/40">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover="wave"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden border-b-2 border-r-2 border-gold/40 bg-deep-2 p-10 transition-colors hover:bg-surface"
            >
              <span className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-gold transition-transform duration-500 group-hover:scale-y-100" />
              <motion.div
                className="mb-4 inline-block origin-bottom text-gold"
                variants={{
                  wave: {
                    rotate: [0, -12, 10, -8, 6, -4, 0],
                    y: [0, -4, 2, -2, 1, 0],
                    transition: { duration: 1.1, ease: "easeInOut" },
                  },
                }}
              >
                <item.icon size={32} strokeWidth={1.4} />
              </motion.div>
              <div className="mb-5 h-[2px] w-10 bg-gold" />
              <h3 className="font-display text-2xl font-bold text-gold">{item.title}</h3>
              <p className="mt-3 font-display italic text-foreground/55 text-[1.05rem]">
                {item.line}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
