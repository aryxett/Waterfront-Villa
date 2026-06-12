import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { value: 7, suffix: "", label: "Bedrooms" },
  { value: 8953, suffix: "+", label: "Instagram Followers" },
  { value: "∞", label: "Infinity Pool", isText: true },
  { value: "360°", label: "Lake Views", isText: true },
];

export function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-80px" });

  return (
    <section ref={containerRef} className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className={`px-6 py-10 text-center lg:py-14 ${
              i > 0 ? "lg:border-l border-border" : ""
            } ${i === 1 ? "border-l border-border lg:border-l" : ""} ${
              i === 2 ? "border-t lg:border-t-0 lg:border-l border-border" : ""
            } ${i === 3 ? "border-t border-l lg:border-t-0 border-border" : ""}`}
          >
            {s.isText ? (
              <div className="font-display text-gold text-[2.8rem] lg:text-[3.5rem] leading-none">
                {s.value}
              </div>
            ) : (
              <Counter to={s.value as number} suffix={s.suffix ?? ""} />
            )}
            <div className="mt-3 text-[0.65rem] uppercase tracking-[0.28em] text-foreground/55">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, { duration: 2.2, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, to, mv]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const unsub = rounded.on("change", (v) => {
      node.textContent = v + suffix;
    });
    return unsub;
  }, [rounded, suffix]);

  return (
    <div className="font-display text-gold text-[2.8rem] lg:text-[3.5rem] leading-none">
      <span ref={ref}>0{suffix}</span>
    </div>
  );
}
