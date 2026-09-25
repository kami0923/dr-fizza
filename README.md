# Afshan Kamran — Physiotherapy Portfolio & Booking Website

A React + Vite + Tailwind CSS website for Dr. Afshan Kamran (DPT), combining a
professional portfolio with a WhatsApp-based appointment booking form.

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

## Before you launch

- **Testimonials**: `src/components/Testimonials.jsx` currently has placeholder
  quotes. Replace them with real patient testimonials (with permission).
- **WhatsApp number**: the booking form sends appointment requests to
  `923339780749` (0333-9780749) via WhatsApp. Update `WHATSAPP_NUMBER` in
  `src/components/Booking.jsx` if the number ever changes.
- **Illustration**: the hero image is an original abstract illustration
  (`src/components/HeroFigure.jsx`), not a photo. Swap in a real photo of
  Dr. Afshan any time by replacing that component with an `<img>` tag.
- **Content**: all text lives directly in the component files under
  `src/components/` — easy to edit without touching layout code.

## Stack

- React 18 + Vite
- Tailwind CSS (custom teal/gold healthcare palette)
- Framer Motion (scroll and hover animation)
- lucide-react (icons)
- Fonts: Fraunces (display) + Plus Jakarta Sans (body), via Google Fonts
