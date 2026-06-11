import { motion } from "framer-motion";
import g3 from "@/assets/gallery-3.png.asset.json";
import g4 from "@/assets/gallery-4.png.asset.json";
import g5 from "@/assets/gallery-5.png.asset.json";
import g6 from "@/assets/gallery-6.png.asset.json";
import g7 from "@/assets/gallery-7.png.asset.json";
import g8 from "@/assets/gallery-8.png.asset.json";
import g16 from "@/assets/gallery-16.png.asset.json";
import g17 from "@/assets/gallery-17.png.asset.json";

const images = [
  { src: g3.url, caption: "Villa & lake at dusk", tall: true },
  { src: g16.url, caption: "Living lounge" },
  { src: g17.url, caption: "Infinity pool view" },
  { src: g4.url, caption: "Master bedroom" },
  { src: g8.url, caption: "Villa by night" },
  { src: g7.url, caption: "Private lawn" },
  { src: g6.url, caption: "Game zone" },
  { src: g5.url, caption: "Lakeview terrace" },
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
