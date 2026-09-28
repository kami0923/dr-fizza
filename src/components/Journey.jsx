import { motion } from "framer-motion";
import { GraduationCap, Stethoscope } from "lucide-react";

const TIMELINE = [
  {
    year: "2019 – 2021",
    kind: "Education",
    title: "F.Sc. Pre-Medical",
    place: "Punjab College, Gujrat",
    text: "Built the scientific foundation in biology, chemistry and physics that led into clinical study.",
  },
  {
    year: "2021 – 2026",
    kind: "Education",
    title: "Doctor of Physical Therapy (DPT)",
    place: "Abasyn University, Islamabad",
    text: "Five years of coursework and supervised clinical training in musculoskeletal, neurological and cardiopulmonary rehabilitation.",
  },
  {
    year: "2025",
    kind: "Clinical placement",
    title: "Clinical Internee",
    place: "CDA Hospital, Islamabad",
    text: "Assisted in delivering patient-centered care under the supervision of senior physiotherapists.",
  },
  {
    year: "2025",
    kind: "Clinical placement",
    title: "Clinical Internee",
    place: "CMH, Islamabad",
    text: "Developed clinical skills in patient management and therapeutic exercise prescription.",
  },
  {
    year: "2025",
    kind: "Clinical placement",
    title: "Clinical Internee",
    place: "PIMS Hospital, Islamabad",
    text: "Gained practical experience in patient assessment, treatment planning and rehabilitation under supervision.",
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
            Five years of study, three hospitals of hands-on practice.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-teal-900/60">
            From pre-medical foundations in Gujrat to supervised clinical training across
            Islamabad's leading hospitals.
          </p>
        </motion.div>

        <div className="relative">
          <span
            className="absolute bottom-4 left-[19px] top-3 w-[2px] rounded-full bg-gradient-to-b from-gold-400/80 via-teal-300/70 to-transparent sm:left-[23px]"
            aria-hidden="true"
          />

          <ol className="space-y-5 sm:space-y-7">
            {TIMELINE.map((item, i) => {
              const Icon = item.kind === "Education" ? GraduationCap : Stethoscope;
              return (
                <motion.li
                  key={`${item.title}-${item.year}-${i}`}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  className="relative pl-14 sm:pl-20"
                >
                  <span className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-teal-200/80 bg-white text-teal-700 shadow-soft sm:h-11 sm:w-11">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>

                  <article className="card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300/70 hover:shadow-card">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-[12.5px] font-semibold text-teal-700">
                        {item.year}
                      </span>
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
