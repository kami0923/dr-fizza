import { motion } from "framer-motion";

const SKILLS = [
  "Patient assessment",
  "Manual therapy",
  "Treatment planning",
  "Post-op rehabilitation",
  "Therapeutic exercise",
  "Patient communication",
];

const LANGUAGES = ["English", "Urdu", "Punjabi"];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
      <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-gold-600 font-semibold text-sm">About</p>
          <h2 className="font-display text-4xl sm:text-5xl text-teal-900 mt-3 leading-[1.1] text-balance">
            Care built on listening first, treating second.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-7"
        >
          <p className="text-lg text-teal-900/80 leading-relaxed">
            Afshan is a compassionate and dedicated Doctor of Physical Therapy with
            hands-on clinical experience across three of Islamabad's leading
            hospitals. Her approach pairs careful assessment with rehabilitation
            plans built around each patient's life, not just their diagnosis —
            because progress that fits a person's routine is progress that lasts.
          </p>
          <p className="text-lg text-teal-900/80 leading-relaxed">
            She believes recovery is a partnership: every plan is explained in
            plain language, every exercise is demonstrated before it's assigned,
            and every visit ends with a clear next step toward mobility, function
            and quality of life.
          </p>

          <div className="grid sm:grid-cols-2 gap-8 pt-4">
            <div>
              <h3 className="font-display text-lg text-teal-800 mb-3">Areas of focus</h3>
              <ul className="space-y-2">
                {SKILLS.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-teal-900/75 text-[15px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg text-teal-800 mb-3">Speaks with patients in</h3>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((l) => (
                  <span
                    key={l}
                    className="text-sm text-teal-800 bg-teal-50 border border-teal-200/70 rounded-full px-3.5 py-1.5"
                  >
                    {l}
                  </span>
                ))}
              </div>
              <h3 className="font-display text-lg text-teal-800 mb-3 mt-7">Based in</h3>
              <p className="text-teal-900/75 text-[15px]">Islamabad, Pakistan</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
