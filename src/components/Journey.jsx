import { motion } from "framer-motion";
import { GraduationCap, Stethoscope } from "lucide-react";

const TIMELINE = [
  {
    year: "2014",
    kind: "Education",
    title: "F.Sc. Pre-Medical",
    place: "Punjab College, Gujrat",
    text: "Completed F.Sc. Pre-Medical in 2014, building the scientific foundation in biology, chemistry and physics that led into clinical study.",
  },
  {
    year: "2014 – 2019",
    kind: "Education",
    title: "Doctor of Physical Therapy (DPT)",
    place: "Islamabad, Pakistan",
    text: "Bachelor's degree in Physical Therapy completed from 2014 to 2019, with coursework and supervised clinical training in musculoskeletal, neurological and cardiopulmonary rehabilitation.",
  },
  {
    year: "2018 – 2019",
    kind: "Internship",
    title: "Clinical Internship",
    place: "PIMS Hospital, Islamabad",
    text: "Completed clinical internship during her DPT studies, assisting in patient assessment, treatment planning and rehabilitation under supervision of senior physiotherapists.",
  },
  {
    year: "2020 – 2022",
    kind: "Education",
    title: "Master of Orthopedic Manipulative Physical Therapy (M.OMPT)",
    place: "Islamabad, Pakistan",
    text: "Specialised postgraduate training in orthopedic manual therapy, advanced musculoskeletal assessment and evidence-based manipulative techniques. Completed her master's degree in 2022.",
  },
  {
    year: "UK-Certified Manual Therapist",
    kind: "Education",
    title: "Advanced Manual Therapy Certification",
    place: "United Kingdom",
    text: "UK-certified manual therapy qualification, adding advanced hands-on musculoskeletal assessment and treatment skills to her clinical practice.",
  },
  {
    kind: "Experience",
    title: "Senior Physiotherapist",
    place: "Dr. Fizza Physiotherapy Clinic, Islamabad",
    text: "Providing personalised orthopedic and post-surgical rehabilitation, manual therapy and therapeutic exercise programmes for patients recovering from injury and surgery.",
  },
  {
    kind: "Experience",
    title: "Senior Physiotherapist",
    place: "Riphah International Hospital, Islamabad",
    text: "Five years of hands-on clinical experience in orthopedic and post-surgical rehabilitation, manual therapy and patient assessment at Riphah International Hospital.",
  },
];

export default function Journey() {
  return (
    <section id="journey" className="section-y relative">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-xl"
        >
          <p className="eyebrow">Journey</p>
          <h2 className="heading-lg mt-3">
            From pre-medical foundations to specialist musculoskeletal care.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-teal-900/60">
            From F.Sc. in 2014 to completing her DPT in 2019, an M.OMPT master's
            in 2022, UK-certified manual therapy, and years of hands-on clinical
            practice since — including five years at Riphah International Hospital.
          </p>
        </motion.div>

        <div className="relative">
          <span
            className="absolute bottom-4 left-[19px] top-3 w-[2px] rounded-full bg-gradient-to-b from-gold-400/80 via-teal-300/70 to-transparent sm:left-[23px]"
            aria-hidden="true"
          />

          <ol className="space-y-5 sm:space-y-7">
            {TIMELINE.map((item, i) => {
              const isEdu = item.kind === "Education";
              const Icon = isEdu ? GraduationCap : Stethoscope;
              // For experience entries, hide the year badge
              const showYear = item.kind !== "Experience";
              return (
                <motion.li
                  key={`${item.title}-${item.year}-${i}`}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  className="relative pl-14 sm:pl-20"
                >
                  <span className={`absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-teal-200/80 bg-white text-teal-700 shadow-soft sm:h-11 sm:w-11 ${!showYear ? "hidden" : ""}`}>
                    <Icon size={17} strokeWidth={1.8} />
                  </span>

                  <article className="card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300/70 hover:shadow-card">
                    <div className="flex flex-wrap items-center gap-3">
                      {showYear && (
                        <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-[12.5px] font-semibold text-teal-700">
                          {item.year}
                        </span>
                      )}
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-gold-600">
                        {item.kind}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl text-teal-900 sm:text-[1.4rem]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] font-semibold text-teal-600">{item.place}</p>
                    <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-teal-900/70">
                      {item.text}
                    </p>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
