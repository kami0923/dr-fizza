# Dr. Fizza — Physiotherapy Portfolio & Booking Website

A React + Vite + Tailwind CSS website for **Dr. Fizza (DPT, M.OMPT)** of **AK Physiotherapy & Rehab**,
combining a professional portfolio with a WhatsApp-based appointment booking form.

## Run it locally

```bash
npm install
npm run dev
```
Then open the local URL it prints (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```
This creates a `dist/` folder you can upload to any static host — Netlify,
Vercel, GitHub Pages, Hostinger, etc.

## Where to change things

- **Contact details, WhatsApp number, services, nav links** — all live in one place:
  `src/data/site.js`. Update a value there and it flows through the navbar, hero,
  booking form, footer and floating WhatsApp button automatically.
- **Text content** — lives directly in the component files under `src/components/`,
  so it can be edited without touching layout code.
- **Colours, fonts, shadows, animations** — `tailwind.config.js` plus the component
  classes in `src/index.css` (buttons, cards, chips, arch frame, form inputs).
- **Logo & favicon** — the "AK" monogram is defined in `src/components/Logo.jsx`
  (used across the site) and `public/favicon.svg` (browser tab icon).

## Before you launch

- **Testimonials**: `src/components/Testimonials.jsx` currently has placeholder
  quotes and star ratings. Replace them with real patient testimonials (with
  permission) and remove the placeholder note under the heading.
- **Contact details are placeholders**: `phoneDisplay` (`0300-0000000`),
  `phoneHref` (`tel:+923000000000`), `whatsapp` (`923000000000`) and `email`
  (`dr.fizza@example.com`) in `src/data/site.js` are dummy values. Swap in the
  real WhatsApp number and email address before launch — the navbar, booking
  form, footer and floating WhatsApp button all read from those fields.
- **Hero portrait**: `src/components/HeroFigure.jsx` is an original vector
  illustration (an editorial-style vector portrait) — it is **not** a photo and
  not an AI-generated image of any real person. To use a real photograph of
  Dr. Fizza instead, put the file in `public/` (e.g. `public/dr-fizza.jpg`) and
  render it inside `src/components/Hero.jsx`:

  ```jsx
  <img
    src="/dr-fizza.jpg"
    alt="Dr. Fizza, DPT, M.OMPT"
    className="h-auto w-full object-cover"
  />
  ```

  A portrait-orientation photo (roughly 4:5, e.g. 880×1120) fits the arched frame
  best.

## Stack

- React 19 + Vite
- Tailwind CSS (custom teal/gold healthcare palette)
- Framer Motion (scroll, hover and entrance animation)
- lucide-react (icons)
- Fonts: Fraunces (display) + Plus Jakarta Sans (body), via Google Fonts

## Accessibility notes

- Fixed navbar height is offset with `scroll-padding-top`, so anchor links land
  correctly on every screen size.
- A "Skip to content" link, visible focus rings, `aria-label`s on icon-only
  buttons and `prefers-reduced-motion` support are all built in.
