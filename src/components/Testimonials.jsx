import { motion } from "framer-motion";
import { Quote } from "lucide-react";

// Sample placeholders — swap in real patient testimonials (with permission) before launch.
const ITEMS = [
  {
    quote:
      "Sample testimonial — replace with a real patient's words about their recovery experience.",
    context: "Knee rehabilitation patient",
  },
  {
    quote:
      "Sample testimonial — describe how the treatment plan was explained and how progress felt.",
    context: "Post-surgical recovery patient",
  },
  {
    quote:
      "Sample testimonial — mention what made the sessions feel supportive and effective.",
    context: "Chronic back pain patient",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-sand-100 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-xl mb-14"
        >
          <p className="text-gold-600 font-semibold text-sm">Patient experience</p>
          <h2 className="font-display text-4xl sm:text-5xl text-teal-900 mt-3 leading-[1.1] text-balance">
            In her patients' words.
          </h2>
          <p className="text-teal-900/60 text-sm mt-4">
            Placeholder quotes shown below — swap these for real patient testimonials once collected.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {ITEMS.map((t, i) => (
            <motion.figure
              key={t.context}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-sand-50 rounded-2xl p-7 border border-teal-900/10"
            >
              <Quote className="text-gold-500 mb-4" size={22} strokeWidth={1.6} />
              <blockquote className="font-display text-lg text-teal-900 leading-snug italic">
                "{t.quote}"
              </blockquote>
              <figcaption className="text-sm text-teal-900/55 mt-5">{t.context}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
