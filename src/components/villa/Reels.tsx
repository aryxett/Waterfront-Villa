import { AnimatePresence, motion } from "framer-motion";
import { Instagram, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import reel1 from "@/assets/reel-1.mp4.asset.json";
import reel2 from "@/assets/reel-2.mp4.asset.json";
import reel3 from "@/assets/reel-3.mp4.asset.json";
import reel4 from "@/assets/reel-4.mp4.asset.json";
import reel5 from "@/assets/reel-5.mp4.asset.json";

const reels = [
  { id: 1, title: "3 Reasons to Book Waterfront", video: reel1.url },
  { id: 2, title: "Looking for the Right Villa in Lonavala?", video: reel2.url },
  { id: 3, title: "POV: The Perfect Luxury Staycation", video: reel3.url },
  { id: 4, title: "Lakeview Mornings & Heart Garden", video: reel4.url },
  { id: 5, title: "Tired? You Need a Break.", video: reel5.url },
];

export function Reels() {
  const stripRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, scrollLeft: 0, moved: false });
  const [grabbing, setGrabbing] = useState(false);
  const [openId, setOpenId] = useState<number | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const onDown = (e: MouseEvent) => {
    const el = stripRef.current;
    if (!el) return;
    drag.current = {
      down: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setGrabbing(true);
  };
  const onMove = (e: MouseEvent) => {
    const el = stripRef.current;
    if (!el || !drag.current.down) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - drag.current.startX) * 1.5;
    if (Math.abs(walk) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.scrollLeft - walk;
  };
  const onUp = () => {
    drag.current.down = false;
    setGrabbing(false);
  };

  const scrollBy = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-reel-card]");
    const step = firstCard ? firstCard.offsetWidth + 20 : 260;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const openReel = (id: number) => {
    if (drag.current.moved) return;
    setOpenId(id);
  };

  const closeReel = () => setOpenId(null);

  // Lock scroll + escape key when modal open
  useEffect(() => {
    if (openId == null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeReel();
    };
    window.addEventListener("keydown", onKey);
    // try unmuted playback
    const v = modalVideoRef.current;
    if (v) {
      v.muted = false;
      v.volume = 1;
      v.play().catch(() => {
        // fallback: play muted if autoplay-with-sound blocked
        v.muted = true;
        v.play().catch(() => {});
      });
    }
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [openId]);

  const activeReel = reels.find((r) => r.id === openId);

  return (
    <section className="bg-deep-2 px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="label mb-5">As Seen On Instagram</div>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}
            >
              The Villa, through <br />
              every <span className="italic text-gold">moment.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Previous"
              onClick={() => scrollBy(-1)}
              className="flex h-11 w-11 items-center justify-center border border-border text-gold transition-colors hover:border-gold hover:bg-gold hover:text-deep"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Next"
              onClick={() => scrollBy(1)}
              className="flex h-11 w-11 items-center justify-center border border-border text-gold transition-colors hover:border-gold hover:bg-gold hover:text-deep"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={stripRef}
        onMouseDown={onDown}
        onMouseMove={onMove}
        onMouseUp={onUp}
        onMouseLeave={onUp}
        className="flex gap-5 overflow-x-auto px-6 lg:px-10 pb-4"
        style={{
          scrollSnapType: "x proximity",
          scrollbarWidth: "none",
          cursor: grabbing ? "grabbing" : "grab",
          paddingLeft: "max(1.5rem, calc((100vw - 80rem) / 2 + 2.5rem))",
        }}
      >
        <style>{`section [class*="overflow-x-auto"]::-webkit-scrollbar { display: none; }`}</style>
        {reels.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            data-reel-card
            className="group relative shrink-0 overflow-hidden cursor-pointer"
            style={{
              width: "min(72vw, 240px)",
              aspectRatio: "9 / 16",
              borderRadius: 14,
              scrollSnapAlign: "start",
            }}
            onClick={() => openReel(r.id)}
          >
            <video
              src={r.video}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 select-none pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/20 to-deep/30 opacity-90 group-hover:opacity-60 transition-opacity duration-300" />

            {/* Bottom overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4">
              <div className="font-display italic text-foreground text-base leading-tight">
                {r.title}
              </div>
              <div className="mt-1 text-[0.6rem] uppercase tracking-[0.22em] text-foreground/65">
                @waterfront.villa
              </div>
            </div>

            {/* Hover gold border */}
            <div className="pointer-events-none absolute inset-0 rounded-[14px] border border-transparent transition-colors duration-500 group-hover:border-gold/60" />
          </motion.div>
        ))}

        {/* trailing spacer for snap */}
        <div className="shrink-0" style={{ width: "1px" }} />
      </div>

      {/* Modal lightbox */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-deep/95 backdrop-blur-md p-4"
            onClick={closeReel}
          >
            <button
              aria-label="Close"
              onClick={closeReel}
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center border border-gold/40 text-gold hover:bg-gold hover:text-deep transition-colors"
            >
              <X size={18} />
            </button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_var(--gold-glow)]"
              style={{
                aspectRatio: "9 / 16",
                height: "min(90vh, 900px)",
                maxWidth: "95vw",
              }}
            >
              <video
                ref={modalVideoRef}
                src={activeReel.video}
                loop
                playsInline
                controls
                onCanPlay={(e) => {
                  const v = e.currentTarget;
                  v.muted = false;
                  v.volume = 1;
                  v.play().catch(() => {
                    v.muted = true;
                    v.play().catch(() => {});
                  });
                }}
                className="h-full w-full object-cover bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto mt-12 max-w-7xl px-0">
        <div className="flex justify-center">
          <a
            href="https://instagram.com/waterfront.villa"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 border border-gold px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.25em] text-gold transition-all hover:bg-gold hover:text-deep"
          >
            <Instagram size={15} />
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
