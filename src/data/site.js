// Single source of truth for the practice details.
// Update a value here and it flows through the navbar, booking form,
// footer and floating WhatsApp button automatically.
export const SITE = {
  doctor: "Dr. Fizza",
  credential: "DPT, M.OMPT",
  clinic: "AK Physiotherapy & Rehab",
  shortBrand: "AK",
  // Placeholder contact details — swap in the real number and email before launch.
  // These are dummy values for demonstration purposes only.
  phoneDisplay: "0300-0000000",
  phoneHref: "tel:+923000000000",
  whatsapp: "923000000000", // same number in international format, digits only
  email: "dr.fizza@example.com", // example.com is reserved for docs, so it can never be a real inbox
  location: "Islamabad, Pakistan",
  country: "Pakistan",
};

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#journey", label: "Journey" },
  { href: "#testimonials", label: "Testimonials" },
];

export const BOOK_LINK = { href: "#booking", label: "Book a visit" };

export const SERVICES = [
  "Orthopedic rehabilitation",
  "Post-surgical recovery",
  "Sports injury care",
  "Neurological rehab",
  "Chronic pain management",
  "Geriatric mobility",
  "Not sure yet",
];

/** Builds a wa.me link, optionally pre-filling the message. */
export const whatsappLink = (message = "") =>
  `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
