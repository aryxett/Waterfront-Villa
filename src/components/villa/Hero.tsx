import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroAsset from "@/assets/villa-hero.png.asset.json";

const headline1 = ["Where", "the", "Lake"];
const headline2 = ["Meets"];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-deep"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0"
      >
        <img
          src={heroAsset.url}
          alt="Waterfront Villa at twilight overlooking Pawna Lake"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Cinematic vignette */}
      <div className="absolute inset-0 hero-vignette" />

      {/* Subtle gold grain shimmer */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(var(--gold) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* Top gradient for nav legibility */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-deep/90 to-transparent" />

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.32em" }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center gap-4 text-[0.65rem] uppercase text-gold"
        >
          <span className="h-px w-8 bg-gold/60" />
          <span>Pawna Lake · Lonavala · Maharashtra</span>
          <span className="h-px w-8 bg-gold/60" />
        </motion.div>

        <h1
          className="font-display text-foreground"
          style={{
            fontSize: "clamp(3.2rem, 8vw, 7.5rem)",
            lineHeight: 0.98,
            fontWeight: 300,
          }}
        >
          <span className="flex flex-wrap justify-center gap-x-[0.28em]">
            {headline1.map((w, i) => (
              <Word key={w} word={w} i={i} delay={0.6} />
            ))}
          </span>
          <span className="flex flex-wrap justify-center gap-x-[0.28em]">
            {headline2.map((w, i) => (
              <Word key={w} word={w} i={i} delay={0.95} />
            ))}
            <Word word="Luxury." i={1} delay={0.95} className="italic text-gold" />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-xl text-[0.95rem] leading-[1.85] text-foreground/75"
        >
          A private lakeview villa crafted for those who seek more than a stay — an
          experience etched in stillness, sunsets, and the quiet grandeur of Pawna Lake.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.8 }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="https://wa.me/918007002000?text=Hi%2C%20I'd%20like%20to%20reserve%20a%20stay%20at%20Waterfront%20Villa."
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex items-center gap-3 bg-gold px-8 py-4 text-[0.72rem] uppercase tracking-[0.25em] text-deep transition-all hover:bg-[var(--gold-light)] hover:shadow-[0_20px_40px_-15px_var(--gold-glow)]"
          >
            Reserve Your Stay
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#gallery"
            className="group inline-flex items-center gap-3 border border-gold/40 px-8 py-4 text-[0.72rem] uppercase tracking-[0.25em] text-foreground transition-all hover:border-gold hover:text-gold"
          >
            Explore the Villa
            <span className="transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <svg width="22" height="34" viewBox="0 0 22 34" fill="none">
          <rect x="1" y="1" width="20" height="32" rx="10" stroke="var(--gold)" strokeWidth="1.2" />
          <motion.rect
            x="9.5"
            y="6"
            width="3"
            height="6"
            rx="1.5"
            fill="var(--gold)"
            animate={{ y: [6, 14, 6], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
        <span className="text-[0.6rem] uppercase tracking-[0.32em] text-foreground/50">
          Scroll to Explore
        </span>
      </motion.div>
    </section>
  );
}

function Word({
  word,
  i,
  delay,
  className = "",
}: {
  word: string;
  i: number;
  delay: number;
  className?: string;
}) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em]">
      <motion.span
        initial={{ y: "110%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{
          duration: 1,
          delay: delay + i * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`inline-block ${className}`}
      >
        {word}
      </motion.span>
    </span>
  );
}
