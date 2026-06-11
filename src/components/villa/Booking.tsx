import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

export function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: "1-5",
    occasion: "Staycation",
    requests: "",
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `🏡 *New Booking — Waterfront Villa*\n\n` +
        `👤 ${form.name}\n📞 ${form.phone}\n` +
        `📅 Check-in: ${form.checkin}\n📅 Check-out: ${form.checkout}\n` +
        `👥 Guests: ${form.guests}\n🎉 Occasion: ${form.occasion}\n` +
        `📝 Notes: ${form.requests || "—"}\n\n_via waterfrontvilla.com_`
    );
    window.open(`https://wa.me/918007002000?text=${msg}`, "_blank");
  };

  const inputCls =
    "w-full border border-border bg-deep px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 focus:border-gold focus:outline-none transition-colors";

  return (
    <section id="booking" className="px-6 py-28 lg:px-10 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="label mb-5">Reserve</div>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", lineHeight: 1.05 }}>
            Your private <br />
            <span className="italic text-gold">lakeside escape.</span>
          </h2>

          <div className="mt-12 border border-border bg-surface p-10">
            <div className="font-display text-gold text-[3rem] leading-none">
              ₹8,999 <span className="text-foreground/50 text-lg">/ night</span>
            </div>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-foreground/55">
              Weekdays · Weekends from ₹12,999
            </p>
            <div className="my-8 gold-divider" />
            <ul className="space-y-3 text-sm text-foreground/75">
              {[
                "Infinity pool all day",
                "Private lawn + bonfire area",
                "Game zone included",
                "Up to 15 guests",
                "Caretaker on premises",
                "Complimentary parking",
              ].map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="text-gold">✦</span> {b}
                </li>
              ))}
            </ul>
          </div>

          <a
            href="tel:8007002000"
            className="mt-6 inline-flex items-center gap-3 text-foreground hover:text-gold transition-colors"
          >
            <Phone size={18} />
            <span className="font-display text-2xl">8007002000</span>
            <span className="text-xs uppercase tracking-[0.22em] text-foreground/50">
              · 9 AM – 9 PM
            </span>
          </a>
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="border border-border bg-surface p-8 lg:p-12"
        >
          <div className="grid gap-5">
            <Field label="Full Name">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputCls}
                placeholder="Your name"
              />
            </Field>
            <Field label="Phone">
              <input
                required
                pattern="[6-9][0-9]{9}"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputCls}
                placeholder="10-digit mobile"
              />
            </Field>
            <div className="grid grid-cols-2 gap-5">
              <Field label="Check-in">
                <input
                  required
                  type="date"
                  value={form.checkin}
                  onChange={(e) => setForm({ ...form, checkin: e.target.value })}
                  className={inputCls}
                  style={{ colorScheme: "dark" }}
                />
              </Field>
              <Field label="Check-out">
                <input
                  required
                  type="date"
                  value={form.checkout}
                  onChange={(e) => setForm({ ...form, checkout: e.target.value })}
                  className={inputCls}
                  style={{ colorScheme: "dark" }}
                />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <Field label="Guests">
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className={inputCls}
                >
                  <option>1-5</option>
                  <option>6-10</option>
                  <option>11-15</option>
                  <option>15+</option>
                </select>
              </Field>
              <Field label="Occasion">
                <select
                  value={form.occasion}
                  onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                  className={inputCls}
                >
                  <option>Staycation</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Corporate</option>
                  <option>Family</option>
                  <option>Other</option>
                </select>
              </Field>
            </div>
            <Field label="Special Requests">
              <textarea
                rows={3}
                value={form.requests}
                onChange={(e) => setForm({ ...form, requests: e.target.value })}
                className={inputCls}
                placeholder="Anything we should know?"
              />
            </Field>

            <button
              type="submit"
              className="mt-3 bg-gold px-8 py-4 text-[0.72rem] uppercase tracking-[0.25em] text-deep transition-all hover:bg-[var(--gold-light)] hover:shadow-[0_20px_40px_-15px_var(--gold-glow)]"
            >
              Send Booking Request →
            </button>
            <p className="text-center text-[0.65rem] uppercase tracking-[0.2em] text-foreground/40">
              We respond on WhatsApp within minutes
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[0.62rem] uppercase tracking-[0.28em] text-foreground/55">
        {label}
      </span>
      {children}
    </label>
  );
}
