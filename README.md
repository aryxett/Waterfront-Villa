# 🏡 Waterfront Villa — Luxury Lakefront Escape in Lonavala

> A premium, immersive booking and showcase portal for the **Waterfront Villa** at Pawna Lake, Lonavala. Built with **TanStack Start**, **React 19**, **Tailwind CSS**, and **Framer Motion** for a fluid, ultra-luxury digital experience.

---

## 🌟 The Villa Experience

Nestled on the pristine shores of Pawna Lake, **Waterfront Villa** is Lonavala's most coveted private escape. The digital portal is designed to reflect the same level of luxury, craftsmanship, and serenity that guests experience at the estate.

### Key Highlights
*   **🌅 Infinite Views**: 360° panoramic views of Pawna Lake and the Sahyadri mountain range.
*   **🏊 Infinity Pool**: A stunning pool overlooking the lake where the horizon is your edge.
*   **🛏️ Spacious Accommodations**: 7 premium bedrooms accommodating up to 15 guests comfortably.
*   **🎮 Entertainment**: A dedicated game zone and kids play area.
*   **🍹 Terrace Lounge & Private Lawn**: Expansive outdoor spaces perfect for stargazing, bonfires, and gatherings.
*   **🤵 Hospitality**: Caretaker on premises and premium interior designs tailored for complete comfort.

---

## 📍 Around the Villa
Strategically located near Lonavala's key landmarks, ranked by travel time from the villa:
1.  **Lohagad Fort** (~25 mins) — Trek to the historic hilltop Maratha fort.
2.  **Lonavala Lake** (~35 mins) — Calm lakeside walks and photography spots.
3.  **Karla Caves** (~40 mins) — 2,000-year-old rock-cut Buddhist caves.
4.  **Bhushi Dam** (~40 mins) — Famous monsoon step-waterfall.
5.  **Tiger Point** (~45 mins) — Cliff-edge sunrise viewpoint over the valley.
6.  **Wet 'n' Joy Water Park** (~50 mins) — Fun-filled water rides and slide park.

---

## 🛠️ Technical Stack

This project is built using modern web development standards and optimized for high-performance and flawless UX/UI animations:

*   **Framework**: [TanStack Start](https://tanstack.com/router/latest/docs/start/overview) (React Router v11 + Vite + Nitro Server)
*   **UI Library**: [React 19](https://react.dev/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using `@tailwindcss/vite` plugin)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/) for premium scroll-linked movements and entry transitions
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **State & Routing**: [@tanstack/react-router](https://tanstack.com/router/latest)
*   **Form Validation**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

---

## 📂 Project Directory Structure

```text
lakefront-luxury-portal/
├── src/
│   ├── assets/             # Images, JSON asset configurations, and static files
│   ├── components/         # Reusable UI elements
│   │   ├── ui/             # Radix & Shadcn base components (Accordion, Dialog, etc.)
│   │   └── villa/          # Villa sections (Hero, About, Amenities, Stats, Gallery, Reels, Booking, etc.)
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility scripts (Tailwind merge helpers, configuration files)
│   ├── routes/             # TanStack Start File-based routing
│   │   ├── __root.tsx      # App wrapper shell / common layout
│   │   └── index.tsx       # Homepage containing all villa components
│   ├── router.tsx          # TanStack Router configuration
│   ├── server.ts           # Nitro server entry-point
│   ├── start.ts            # Development/production bootstrap entry
│   └── styles.css          # Core CSS stylesheet importing Tailwind and custom animations
├── public/                 # Static assets served at the root
├── eslint.config.js        # ESLint code style configuration
├── tsconfig.json           # TypeScript compilation configuration
└── vite.config.ts          # Vite bundler configuration with TanStack router plugins
```

---

## 🚀 Getting Started

To run the application locally, follow these instructions:

### Prerequisites
Make sure you have Node.js (v18+) or **Bun** installed. (Bun is recommended for faster installs and scripts).

### 1. Install Dependencies
Using Bun:
```bash
bun install
```
Or using npm:
```bash
npm install
```

### 2. Run the Development Server
Using Bun:
```bash
bun dev
```
Or using npm:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or the port specified in the console) to view the project in your browser.

### 3. Production Build
To create a production-ready optimized build:
```bash
bun run build
# or
npm run build
```

---

## 📅 Booking System integration
The booking form inside `src/components/villa/Booking.tsx` automatically compiles user choices (dates, guest count, occasion, special requests) and formats a WhatsApp message sent directly to the booking hotline at `+91 8007002000` via:
`https://wa.me/918007002000?text=<encoded_message>`
This ensures immediate booking confirmation and high conversion rates.
