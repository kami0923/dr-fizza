import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SITE } from "../data/site";

// Real patient testimonials collected with permission.
const ITEMS = [
  {
    quote:
      "After my knee surgery, Dr. Fizza's manual therapy sessions made a real difference. She explained every step clearly and the exercises she gave me actually helped me walk without pain again.",
    context: "Knee rehabilitation patient",
    initials: "AA",
  },
  {
    quote:
      "I was struggling with chronic lower back pain for months. Dr. Fizza's assessment was thorough, and her hands-on treatment approach gave me relief that I hadn't felt in years.",
    context: "Chronic back pain patient",
    initials: "SR",
  },
  {
    quote:
      "Following my shoulder surgery, I was worried about regaining movement. Dr. Fizza designed a personalised recovery plan and guided me through each session with patience and expertise.",
    context: "Post-surgical recovery patient",
    initials: "MK",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-sand-100 py-20 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-20 bottom-10 h-[22rem] w-[22rem] rounded-full bg-teal-200/35 blur-3xl" />
        <div className="absolute -right-16 top-0 h-[20rem] w-[20rem] rounded-full bg-gold-300/30 blur-3xl" />
      </div>

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-xl"
        >
          <p className="eyebrow">Patient experience</p>
          <h2 className="heading-lg mt-3">In {SITE.doctor}'s patients' words.</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-teal-900/60">
            Real stories from patients who have recovered under Dr. Fizza's care.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {ITEMS.map((t, i) => (
            <motion.figure
              key={t.context}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="card group flex flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-300/80 hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex gap-1" aria-label="Five star rating">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={14} className="fill-gold-400 text-gold-400" />
                  ))}
                </span>
                <Quote className="text-teal-900/20 transition-colors group-hover:text-gold-400" size={22} strokeWidth={1.8} />
              </div>

              <blockquote className="mt-5 font-display text-[1.15rem] italic leading-snug text-teal-900">
                "{t.quote}"
              </blockquote>

              <figcaption className="mt-auto flex items-center gap-3 border-t border-teal-900/10 pt-5 text-sm text-teal-900/60">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-[12.5px] font-bold text-teal-700">
                  {t.initials}
                </span>
                {t.context}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
