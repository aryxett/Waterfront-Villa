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
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const [playingId, setPlayingId] = useState<number | null>(null);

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

  const togglePlay = (id: number) => {
    if (drag.current.moved) return;
    const v = videoRefs.current[id];
    if (!v) return;
    if (playingId === id && !v.paused) {
      v.pause();
      setPlayingId(null);
      return;
    }
    // pause others
    Object.entries(videoRefs.current).forEach(([k, el]) => {
      if (el && Number(k) !== id) {
        el.pause();
        el.muted = true;
      }
    });
    v.muted = false;
    v.currentTime = v.currentTime || 0;
    v.play().catch(() => {});
    setPlayingId(id);
  };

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
        {reels.map((r, i) => {
          const isPlaying = playingId === r.id;
          return (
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
              onClick={() => togglePlay(r.id)}
            >
              <video
                ref={(el) => {
                  videoRefs.current[r.id] = el;
                }}
                src={r.video}
                autoPlay
                loop
                muted
                playsInline
                onPause={() => {
                  if (playingId === r.id) setPlayingId(null);
                }}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 select-none"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-deep via-deep/20 to-deep/30 transition-opacity duration-300 ${
                  isPlaying ? "opacity-0" : "opacity-100"
                }`}
              />

              {/* Play / Pause button */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                  isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/95 text-deep shadow-[0_10px_30px_-5px_var(--gold-glow)] transition-all duration-300 group-hover:scale-110">
                  {isPlaying ? (
                    <Pause size={20} fill="currentColor" />
                  ) : (
                    <Play size={20} fill="currentColor" className="ml-0.5" />
                  )}
                </div>
              </div>

              {/* Bottom overlay */}
              <div
                className={`absolute inset-x-0 bottom-0 p-4 transition-opacity duration-300 ${
                  isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
              >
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
          );
        })}

        {/* trailing spacer for snap */}
        <div className="shrink-0" style={{ width: "1px" }} />
      </div>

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
