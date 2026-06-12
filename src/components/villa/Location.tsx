import { motion } from "framer-motion";
import { MapPin, Car, Phone, Instagram } from "lucide-react";
import heroAsset from "@/assets/villa-hero.png.asset.json";

const items = [
  {
    icon: MapPin,
    title: "Address",
    body: "Waterfront Villa, Pawna Lake, Lonavala, Maharashtra 410401",
  },
  {
    icon: Car,
    title: "How to Reach",
    body: "2 hrs from Mumbai · 1 hr from Pune · Near Pawna Dam",
  },
  {
    icon: Phone,
    title: "Call",
    body: "8007002000 (9 AM – 9 PM)",
  },
  {
    icon: Instagram,
    title: "Instagram",
    body: "@waterfront.villa",
  },
];

export function Location() {
  return (
    <section id="location" className="bg-deep-2 px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="aspect-[5/6] overflow-hidden"
        >
          <img src={heroAsset.url} alt="Villa under twilight sky" className="h-full w-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          <div className="label mb-5">Find Us</div>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}>
            Two hours from Mumbai. <br />
            <span className="italic text-gold">A world away from both.</span>
          </h2>

          <div className="mt-10 grid gap-px bg-border sm:grid-cols-2">
            {items.map((it) => (
              <div key={it.title} className="bg-deep p-6">
                <it.icon className="text-gold mb-4" size={20} strokeWidth={1.4} />
                <div className="text-[0.62rem] uppercase tracking-[0.25em] text-foreground/50">
                  {it.title}
                </div>
                <div className="mt-2 text-sm text-foreground/85 leading-relaxed">{it.body}</div>
              </div>
            ))}
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Waterfront+by+Aashiyaanaa+Villa+Pawna+Lake+Lonavala"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 border border-gold px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.25em] text-gold transition-all hover:bg-gold hover:text-deep"
          >
            Open in Google Maps →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
