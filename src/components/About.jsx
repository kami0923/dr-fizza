import { motion } from "framer-motion";
import { BriefcaseMedical, Check, GraduationCap, Languages, MapPin, Quote, ShieldCheck } from "lucide-react";
import { SITE } from "../data/site";

const SKILLS = [
  "Patient assessment",
  "Manual therapy",
  "Treatment planning",
  "Post-op rehabilitation",
  "Therapeutic exercise",
  "Patient communication",
];

const CREDENTIALS = [
  {
    icon: GraduationCap,
    label: "Doctor of Physical Therapy",
    value: "DPT",
  },
  {
    icon: GraduationCap,
    label: "Master of Orthopedic Manipulative Physical Therapy",
    value: "M.OMPT",
  },
  {
    icon: ShieldCheck,
    label: "UK-Certified Manual Therapist",
    value: "Advanced manual therapy certification",
  },
  {
    icon: BriefcaseMedical,
    label: "Clinical internship",
    value: "PIMS Hospital, Islamabad",
  },
  {
    icon: BriefcaseMedical,
    label: "Clinical experience",
    value: "Orthopedic & post-surgical rehab",
  },
  {
    icon: BriefcaseMedical,
    label: "Hospital experience",
    value: "Riphah International Hospital — 5 years",
  },
  { icon: Languages, label: "Speaks with patients in", value: "English · Urdu · Punjabi" },
  { icon: MapPin, label: "Based in", value: "Islamabad, Pakistan" },
];

export default function About() {
  return (
    <section id="about" className="section-y relative">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">About</p>
            <h2 className="heading-lg mt-3">Care built on listening first, treating second.</h2>
            <p className="mt-5 leading-relaxed text-teal-900/70">
              Every session starts with understanding what your body is telling us — then building
              the plan around your life, your work and your goals.
            </p>

            <div className="rule my-8" />

            <ul className="space-y-5">
              {CREDENTIALS.map((item) => (
                <li key={item.label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-teal-200/70 bg-white text-teal-700 shadow-soft">
                    <item.icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="leading-snug">
                    <span className="block text-[12.5px] font-semibold uppercase tracking-[0.12em] text-gold-600">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-[15px] text-teal-900/80">{item.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            <p className="text-[17px] leading-relaxed text-teal-900/80 sm:text-lg">
              {SITE.doctor} is a compassionate and dedicated Doctor of Physical Therapy with a
              Master's in Orthopedic Manipulative Physical Therapy (M.OMPT). She combines her
              DPT training with advanced manual therapy skills to deliver care that fits each
              patient's life, not just their diagnosis — because progress that fits a person's
              routine is progress that lasts.
            </p>
            <p className="text-[17px] leading-relaxed text-teal-900/80 sm:text-lg">
              After completing her internship during her DPT studies and her master's in OMPT,
              she now brings years of hands-on clinical experience in orthopedic and
              post-surgical rehabilitation. She believes recovery is a partnership: every plan
              is explained in plain language, every exercise is demonstrated before it's
              assigned, and every visit ends with a clear next step toward mobility, function
              and quality of life.
            </p>

            <div className="pt-2">
              <h3 className="font-display text-lg text-teal-800">Areas of focus</h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/80 px-3.5 py-2 text-[14px] font-medium text-teal-800 shadow-soft transition-colors hover:border-gold-400/70 hover:bg-white"
                  >
                    <Check size={14} className="text-gold-600" strokeWidth={2.6} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <figure className="card relative overflow-hidden p-7">
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold-300/25 blur-2xl"
                aria-hidden="true"
              />
              <Quote className="text-gold-500" size={22} strokeWidth={1.8} />
              <blockquote className="relative mt-4 font-display text-xl italic leading-snug text-teal-900">
                "Recovery is a partnership — the plan only works when it fits the person living it."
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-teal-900/60">
                {SITE.doctor}, {SITE.credential}
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
