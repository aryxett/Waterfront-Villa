import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";

const WhatsAppIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.83 9.83 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z"/>
  </svg>
);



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
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 60);
  });

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 backdrop-blur-xl backdrop-saturate-150"
        style={{
          backgroundColor: scrolled ? "oklch(0.13 0.01 160 / 0.55)" : "oklch(0.13 0.01 160 / 0.3)",
          borderBottom: `1px solid ${scrolled ? "var(--border)" : "rgba(255,255,255,0.08)"}`,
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

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href="tel:8007002000"
              className="flex items-center gap-2 text-[0.78rem] tracking-wide text-foreground/85 transition-colors hover:text-gold"
            >
              <Phone size={14} className="text-gold" />
              +91 80070 02000
            </a>
            <a
              href="https://wa.me/918007002000?text=Hi%2C%20I'd%20like%20to%20reserve%20a%20stay%20at%20Waterfront%20Villa."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[0.75rem] font-medium tracking-wide text-deep transition-all hover:bg-gold/90 hover:shadow-[0_0_24px_-4px_var(--gold)]"
            >
              <WhatsAppIcon size={15} />
              Book on WhatsApp
            </a>
          </div>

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
          <li className="pt-4 flex flex-col gap-3">
            <a
              href="tel:8007002000"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 text-base text-foreground/85"
            >
              <Phone size={16} className="text-gold" />
              +91 80070 02000
            </a>
            <a
              href="https://wa.me/918007002000?text=Hi%2C%20I'd%20like%20to%20reserve%20a%20stay%20at%20Waterfront%20Villa."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-deep"
            >
              <WhatsAppIcon size={16} />
              Book on WhatsApp
            </a>
          </li>
        </ul>
      </motion.div>
    </>
  );
}
