export function Footer() {
  const cols = [
    {
      title: "Navigate",
      links: [
        { label: "About", href: "#about" },
        { label: "Amenities", href: "#amenities" },
        { label: "Gallery", href: "#gallery" },
        { label: "Experiences", href: "#experiences" },
        { label: "Location", href: "#location" },
      ],
    },
    {
      title: "Amenities",
      links: [
        { label: "Infinity Pool", href: "#amenities" },
        { label: "Private Lawn", href: "#amenities" },
        { label: "Bonfire", href: "#amenities" },
        { label: "Game Zone", href: "#amenities" },
        { label: "Terrace", href: "#amenities" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "8007002000", href: "tel:8007002000" },
        { label: "@waterfront.villa", href: "https://instagram.com/waterfront.villa" },
        { label: "Pawna Lake, Lonavala", href: "#location" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-deep-2 px-6 pt-20 pb-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <div className="font-display text-2xl text-gold">Waterfront Villa</div>
            <p className="mt-3 text-[0.62rem] uppercase tracking-[0.28em] text-foreground/55">
              Pawna Lake · Lonavala
            </p>
            <p className="mt-6 max-w-xs font-display italic text-foreground/70 leading-relaxed">
              "Not merely a place to stay — a place to genuinely pause."
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="label mb-5">{c.title}</div>
              <ul className="space-y-3 text-sm text-foreground/70">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="hover:text-gold transition-colors cursor-pointer"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-[0.65rem] uppercase tracking-[0.25em] text-foreground/45 sm:flex-row">
          <span>© 2025 Waterfront Villa</span>
          <span>
            Managed by <span className="text-gold">@studio.barkat</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
