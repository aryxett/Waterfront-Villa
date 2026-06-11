import { Phone } from "lucide-react";

export function FloatingCTA() {
  return (
    <a
      href="tel:8007002000"
      className="pulse-ring fixed bottom-6 right-6 z-40 inline-flex items-center gap-3 rounded-full bg-gold px-5 py-3.5 text-[0.7rem] uppercase tracking-[0.22em] text-deep shadow-[0_15px_40px_-10px_var(--gold-glow)] transition-transform hover:scale-105"
    >
      <Phone size={16} strokeWidth={2.4} />
      <span className="hidden sm:inline">Book Now · 8007002000</span>
      <span className="sm:hidden">Book</span>
    </a>
  );
}
