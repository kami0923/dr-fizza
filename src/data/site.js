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
    image: "/acupuncture.jpg",
    description: "Precision needle therapy to relieve pain, reduce inflammation and stimulate natural healing. Ultra-fine, sterile needles are placed at specific points to calm the nervous system and release tension. This gentle approach can help with chronic pain, headaches, stress and overall wellbeing.",
  },
  {
    title: "Chiropractor",
    image: "/pic 4.jpeg",
    description: "Gentle spinal and joint adjustments restore alignment, improve mobility and ease nervous system stress. Careful, controlled pressure helps the body move freely again and supports back pain, neck stiffness, posture concerns and restricted range of motion.",
  },
  {
    title: "Electrotherapy",
    image: "/electrotherapy.webp",
    description: "Targeted electrical stimulation helps control pain, re-educate muscles and support tissue repair. The treatment activates weakened muscles, improves circulation and can complement exercise and manual therapy. It is especially useful during recovery after injury or surgery.",
  },
  {
    title: "Manual Therapy",
    image: "/exercise.jpeg",
    description: "Hands-on joint mobilisation and soft-tissue techniques restore movement and reduce stiffness. Precise techniques loosen tight muscles, free restricted joints and improve circulation. It is ideal for frozen shoulder, back stiffness, limited mobility and post-surgical recovery.",
  },
  {
    title: "Dry Needling",
    image: "/needling.jpeg",
    description: "Fine needles target tight muscle knots and trigger points to release tension and ease chronic pain. Treatment improves blood flow and may restore normal muscle movement. It can be helpful for deep aches in the neck, back, shoulders and limbs.",
  },
  {
    title: "Dry Cupping",
    image: "/cupping.jpeg",
    description: "Suction cups lift the skin and underlying tissue to improve circulation and release tight fascia. This gentle therapy can reduce muscle tension, ease stubborn knots and support sports recovery when combined with a personalised movement plan.",
  },
  {
    title: "Pain Management",
    image: "/pic 4.jpeg",
    description: "A comprehensive assessment identifies the cause of acute or chronic pain and guides an individual treatment plan. Care may combine manual therapy, needling, electrotherapy and movement advice to reduce symptoms, improve function and build confidence for daily life.",
  },
];

export const SERVICES = SERVICES_WITH_IMAGES.map((s) => s.title);

/** Builds a wa.me link, optionally pre-filling the message. */
export const whatsappLink = (message = "") =>
  `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
