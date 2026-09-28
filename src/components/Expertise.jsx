import { motion } from "framer-motion";
import { Activity, Bone, Brain, Dumbbell, HeartPulse, UserRound, Waves } from "lucide-react";

const ITEMS = [
  {
    icon: Bone,
    title: "Orthopedic rehabilitation",
    text: "Restoring strength and range of motion after joint, back and muscular injuries — from the first assessment to the last set of exercises.",
    big: true,
  },
  {
    icon: Activity,
    title: "Post-surgical recovery",
    text: "Structured, staged programmes following orthopedic and joint procedures.",
  },
  {
    icon: Dumbbell,
    title: "Sports injury care",
    text: "Getting active patients back to their sport, safely and fully.",
  },
  {
    icon: Brain,
    title: "Neurological rehab",
    text: "Movement retraining for stroke and neurological conditions.",
  },
  {
    icon: HeartPulse,
    title: "Chronic pain management",
    text: "Long-term strategies for pain that hasn't responded to rest alone.",
  },
  {
    icon: UserRound,
    title: "Geriatric mobility",
    text: "Balance, fall-prevention and independence-focused care for older adults.",
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="relative overflow-hidden bg-teal-900 py-20 text-sand-50 sm:py-28 lg:py-32">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full bg-teal-600/25 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-[24rem] w-[24rem] rounded-full bg-gold-500/15 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.14] line-grid" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
      </div>

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-xl"
        >
          <p className="eyebrow-light">
            <Waves size={13} /> Expertise
          </p>
          <h2 className="mt-3 font-display text-[2rem] leading-[1.12] tracking-tight text-balance text-sand-50 sm:text-4xl lg:text-[2.75rem]">
            Where a treatment plan makes the biggest difference.
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className={`group card-dark relative overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/50 hover:bg-white/[0.08] ${
                item.big ? "sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:flex lg:flex-col lg:justify-between" : ""
              }`}
            >
              <span
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold-400/0 blur-2xl transition-all duration-500 group-hover:bg-gold-400/20"
                aria-hidden="true"
              />
              <span className="pointer-events-none absolute right-6 top-6 font-display text-[13px] text-sand-50/25">
                0{i + 1}
              </span>

              <div className="relative">
                <span
                  className={`mb-6 inline-flex items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-400/10 text-gold-300 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                    item.big ? "h-16 w-16" : "h-12 w-12"
                  }`}
                >
                  <item.icon size={item.big ? 30 : 22} strokeWidth={1.6} />
                </span>
                <h3
                  className={`mb-2.5 font-display ${
                    item.big ? "text-2xl sm:text-[1.7rem]" : "text-xl"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-sand-50/70">{item.text}</p>
              </div>

              {item.big && (
                <div className="relative mt-8 hidden border-t border-sand-50/15 pt-6 lg:block">
                  <p className="text-[13px] leading-relaxed text-sand-50/60">
                    Most programmes begin with a full movement assessment, then progress week by
                    week toward measured, everyday goals.
                  </p>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
