import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Languages, MapPin, Sparkles, Stethoscope } from "lucide-react";
//import HeroFigure from "./HeroFigure";
import { BOOK_LINK, SITE } from "../data/site";

const ease = [0.22, 1, 0.36, 1];

const STATS = [
  { value: "3", label: "Languages spoken" },
  { value: "7 yrs", label: "DPT + M.OMPT training" },
  { value: "2+", label: "Years in practice" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36">
      {/* soft layered backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-sand-50 via-sand-100 to-sand-100" />
        <div className="absolute -left-28 top-16 h-[24rem] w-[24rem] rounded-full bg-teal-200/45 blur-3xl" />
        <div className="absolute -right-24 -top-28 h-[30rem] w-[30rem] rounded-full bg-gold-300/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-teal-100/70 blur-3xl" />
        <div className="absolute inset-0 grain-bg opacity-60" />
      </div>

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-teal-200/80 bg-white/70 px-4 py-2 text-[12.5px] font-semibold text-teal-800 shadow-soft backdrop-blur sm:text-[13px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-gold-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-500" />
            </span>
            Doctor of Physical Therapy · {SITE.location.split(",")[0]}
          </span>

          <h1 className="heading-xl mt-6">
            {/* Two explicit lines: punctuation never sits next to the
                inline-block highlight, so the comma can't orphan onto its
                own line at any viewport width. */}
            <span className="block">
              Movement is{" "}
              <span className="relative inline-block">
                medicine
                <span
                  className="absolute inset-x-0 bottom-1 -z-10 h-3 rounded-full bg-gold-300/60 sm:h-4"
                  aria-hidden="true"
                />
              </span>
            </span>
            <span className="block">and recovery is a plan — not a guess.</span>
          </h1>

          <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-teal-900/75 sm:text-lg">
            {SITE.doctor} designs personal rehabilitation programmes that rebuild strength, ease
            pain and restore confidence in movement — for patients recovering from injury, surgery,
            or everyday wear.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <a href={BOOK_LINK.href} className="btn-primary group">
              Book an appointment
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <a href="#journey" className="btn-outline">
              <Stethoscope size={17} className="text-teal-600" />
              See her training
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-teal-900/10 pt-7">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-[1.75rem] leading-none text-teal-800">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block text-[12.5px] leading-snug text-teal-900/60">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] text-teal-900/65">
            <li className="inline-flex items-center gap-2">
              <BadgeCheck size={15} className="text-gold-600" />
              UK-Certified Manual Therapist
            </li>
            <li className="inline-flex items-center gap-2">
              <Languages size={15} className="text-gold-600" />
              English · Urdu · Punjabi
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[25rem] sm:max-w-[27rem]"
        >
          <div
            className="absolute -inset-3 -z-10 rounded-[14rem] bg-gradient-to-br from-gold-300/55 via-transparent to-teal-300/50 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative">
            <div className="arch-frame overflow-hidden border border-white/70 bg-white/60 p-2 shadow-lift backdrop-blur">
              <div className="arch-frame overflow-hidden bg-gradient-to-b from-teal-50/70 to-sand-50">
<img
  src="/dr2.png"
  alt="Dr. Fizza, physiotherapist"
  className="block h-auto w-full object-cover"
/>              </div>
            </div>

            <FloatCard
              className="-left-3 top-20 sm:-left-10"
              delay={0.55}
              icon={BadgeCheck}
              title="UK-Certified Manual Therapist"
              subtitle="Advanced manual therapy certification"
            />
            <FloatCard
              className="-right-3 bottom-24 sm:-right-8"
              delay={0.7}
              icon={Sparkles}
              title="Assessment first"
              subtitle="Plan built around you"
            />

            {/* gold seal */}
            <div className="absolute -bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-gold-300/70 bg-white/90 px-4 py-2 shadow-card backdrop-blur sm:inline-flex">
              <MapPin size={14} className="text-gold-600" />
              <span className="text-[12.5px] font-semibold text-teal-900">{SITE.location}</span>
            </div>
          </div>

          {/* mobile credential strip (floating cards are hidden on small screens) */}
          <ul className="mt-6 flex flex-wrap justify-center gap-2 sm:hidden">
            <li className="chip">UK-Certified Manual Therapist</li>
            <li className="chip">Assessment first</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function FloatCard({ className = "", delay = 0, icon: Icon, title, subtitle }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 14, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease, delay }}
      className={`absolute hidden sm:block ${className}`}
    >
      <span className="block animate-floaty rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-card backdrop-blur-md">
        <span className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <Icon size={15} />
          </span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap text-[13px] font-semibold text-teal-900">
              {title}
            </span>
            <span className="mt-0.5 block whitespace-nowrap text-[11.5px] text-teal-900/60">
              {subtitle}
            </span>
          </span>
        </span>
      </span>
    </motion.span>
  );
}
