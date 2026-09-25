import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import HeroFigure from "./HeroFigure";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 grain-bg opacity-70 pointer-events-none" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <div className="inline-flex items-center gap-2 text-teal-700 text-sm font-medium bg-teal-50 border border-teal-200/70 rounded-full px-4 py-1.5">
            <Sparkles size={14} className="text-gold-500" />
            Doctor of Physical Therapy · Islamabad
          </div>

          <h1 className="font-display text-[2.6rem] leading-[1.05] sm:text-6xl sm:leading-[1.05] text-teal-900 mt-6 text-balance">
            Movement is medicine, and recovery is a plan, not a guess.
          </h1>

          <p className="mt-6 text-[17px] sm:text-lg text-teal-900/75 max-w-lg leading-relaxed">
            Dr. Afshan Kamran designs personal rehabilitation programmes that rebuild
            strength, ease pain and restore confidence in movement — for patients
            recovering from injury, surgery, or everyday wear.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="group inline-flex items-center gap-2 rounded-full bg-teal-800 text-sand-50 pl-6 pr-5 py-3.5 font-semibold hover:bg-teal-700 transition-colors"
            >
              Book an appointment
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#journey"
              className="inline-flex items-center gap-2 text-teal-900 font-semibold border-b-2 border-gold-500 pb-0.5 hover:text-teal-600 transition-colors"
            >
              See her training
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 max-w-md gap-6 border-t border-teal-900/10 pt-7">
            <Stat number="3" label="Clinical placements" />
            <Stat number="2026" label="DPT graduate" />
            <Stat number="3" label="Languages spoken" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          <HeroFigure className="w-full h-auto drop-shadow-[0_18px_40px_rgba(18,70,63,0.18)]" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ number, label }) {
  return (
    <div>
      <div className="font-display text-3xl text-teal-800">{number}</div>
      <div className="text-[13px] text-teal-900/60 mt-1 leading-snug">{label}</div>
    </div>
  );
}
