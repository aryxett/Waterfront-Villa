import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Experiences", href: "#experiences" },
  { label: "Location", href: "#location" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 60);
    setHidden(y > 200 && y > prev);
  });

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
        style={{
          backgroundColor: scrolled ? "oklch(0.13 0.01 160 / 0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          transition: "background-color 0.4s ease, border-color 0.4s ease",
        }}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#top" className="flex flex-col leading-none">
            <span className="font-display text-[1.35rem] text-gold tracking-wide">Waterfront Villa</span>
            <span className="text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground mt-1">
              Pawna Lake · Lonavala
            </span>
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[0.7rem] uppercase tracking-[0.22em] text-foreground/75 transition-colors hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#booking"
            className="hidden border border-gold px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.22em] text-gold transition-all hover:bg-gold hover:text-deep lg:inline-block"
          >
            Book Now
          </a>

          <button
            aria-label="Menu"
            onClick={() => setOpen(true)}
            className="text-gold lg:hidden"
          >
            <Menu size={24} />
          </button>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={{ x: open ? 0 : "100%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-y-0 right-0 z-[60] w-[82%] max-w-sm bg-deep-2 px-8 py-10 lg:hidden"
        style={{ borderLeft: "1px solid var(--border)" }}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-xl text-gold">Menu</span>
          <button aria-label="Close" onClick={() => setOpen(false)} className="text-gold">
            <X size={22} />
          </button>
        </div>
        <ul className="mt-10 flex flex-col gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl text-foreground hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="inline-block border border-gold px-6 py-3 text-[0.7rem] uppercase tracking-[0.22em] text-gold"
            >
              Book Now
            </a>
          </li>
        </ul>
      </motion.div>
    </>
  );
}
