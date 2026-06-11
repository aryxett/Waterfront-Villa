import { motion } from "framer-motion";
import heroAsset from "@/assets/villa-hero.png.asset.json";

const images = [
  { src: heroAsset.url, caption: "The villa at twilight", tall: true },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", caption: "Lakefront infinity pool" },
  { src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80", caption: "Pawna at golden hour" },
  { src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80", caption: "Interior warmth" },
  { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", caption: "Bonfire evenings" },
];

export function Gallery() {
  return (
    <section id="gallery" className="px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="label mb-5">Gallery</div>
            <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}>
              The Villa <span className="italic text-gold">in Frames.</span>
            </h2>
          </div>
          <p className="max-w-sm text-foreground/60 text-sm leading-relaxed">
            A glimpse of the spaces, light, and quiet that define a stay at Waterfront.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-[3px]" style={{ gridTemplateRows: "300px 300px" }}>
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden bg-surface ${
                img.tall ? "row-span-2 col-span-3 md:col-span-1" : "col-span-3 md:col-span-1"
              }`}
            >
              <img
                src={img.src}
                alt={img.caption}
                className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-5 left-5 font-display italic text-gold text-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                {img.caption}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
