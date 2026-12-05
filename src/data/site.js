// Single source of truth for the practice details.
// Update a value here and it flows through the navbar, booking form,
// footer and floating WhatsApp button automatically.
export const SITE = {
  doctor: "Dr. Fizza",
  credential: "DPT, M.OMPT, UK-Certified Manual Therapist",
  clinic: "Dr. Fizza Physiotherapy Clinic",
  shortBrand: "DF",
  // Contact details — update here and it flows through the navbar, booking
  // form, footer and floating WhatsApp button automatically.
  phoneDisplay: "0305-9454493",
  phoneHref: "tel:+923059454493",
  whatsapp: "923059454493", // same number in international format, digits only
  email: "drfizzashafi@gmail.com",
  location: "Islamabad, Pakistan",
  country: "Pakistan",
};

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#services", label: "Services" },
  { href: "#journey", label: "Journey" },
  { href: "#testimonials", label: "Testimonials" },
];

export const BOOK_LINK = { href: "#booking", label: "Book a visit" };

export const SERVICES_WITH_IMAGES = [
  {
    title: "Acupuncture",
    image: "/pic 3.jpeg",
    description: "Precision needle therapy to relieve pain, reduce inflammation and stimulate natural healing responses.",
  },
  {
    title: "Chiropractor",
    image: "/pic 4.jpeg",
    description: "Gentle spinal and joint adjustments to restore alignment, improve mobility and reduce nervous system stress.",
  },
  {
    title: "Electrotherapy",
    image: "/needling.jpeg",
    description: "Electrical stimulation for muscle re-education, pain control and accelerated tissue repair.",
  },
  {
    title: "Manual Therapy",
    image: "/exercise.jpeg",
    description: "Hands-on joint mobilisation and soft-tissue techniques to restore movement and reduce stiffness.",
  },
  {
    title: "Dry Needling",
    image: "/needling.jpeg",
    description: "Targeted trigger-point release using fine needles to ease muscular tension and chronic pain.",
  },
  {
    title: "Dry Cupping",
    image: "/cupping.jpeg",
    description: "Suction-based therapy to improve circulation, release fascia and support faster recovery.",
  },
  {
    title: "Pain Management",
    image: "/pic 4.jpeg",
    description: "Comprehensive assessment and evidence-based strategies for acute and chronic pain relief.",
  },
];

export const SERVICES = SERVICES_WITH_IMAGES.map((s) => s.title);

/** Builds a wa.me link, optionally pre-filling the message. */
export const whatsappLink = (message = "") =>
  `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
