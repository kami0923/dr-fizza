import { motion } from "framer-motion";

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
    <section id="journey" className="mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-xl mb-16"
      >
        <p className="text-gold-600 font-semibold text-sm">Journey</p>
        <h2 className="font-display text-4xl sm:text-5xl text-teal-900 mt-3 leading-[1.1] text-balance">
          Five years of study, three hospitals of hands-on practice.
        </h2>
      </motion.div>

      <div className="relative pl-8 sm:pl-10">
        <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-teal-900/15" />
        <div className="space-y-12">
          {TIMELINE.map((item, i) => (
            <motion.div
              key={item.title + item.year}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="relative"
            >
              <span className="absolute -left-8 sm:-left-10 top-1.5 h-[15px] w-[15px] rounded-full bg-sand-50 border-2 border-gold-500" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <span className="text-sm font-semibold text-gold-600 sm:w-28 shrink-0">{item.year}</span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-teal-900/45 mb-1">{item.kind}</p>
                  <h3 className="font-display text-xl sm:text-2xl text-teal-900">{item.title}</h3>
                  <p className="text-teal-700 font-medium text-[15px] mt-0.5">{item.place}</p>
                  <p className="text-teal-900/70 text-[15px] mt-2 max-w-xl leading-relaxed">{item.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
