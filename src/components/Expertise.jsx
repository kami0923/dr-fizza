import { motion } from "framer-motion";
import { Activity, Bone, HeartPulse, Dumbbell, Brain, UserRound } from "lucide-react";

const ITEMS = [
  {
    icon: Bone,
    title: "Orthopedic rehabilitation",
    text: "Restoring strength and range of motion after joint, back and muscular injuries.",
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
    <section id="expertise" className="bg-teal-900 text-sand-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-xl mb-14"
        >
          <p className="text-gold-400 font-semibold text-sm">Expertise</p>
          <h2 className="font-display text-4xl sm:text-5xl mt-3 leading-[1.1] text-balance">
            Where a treatment plan makes the biggest difference.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className={`group rounded-2xl border border-sand-50/15 p-7 hover:border-gold-500/60 hover:bg-white/[0.04] transition-colors ${
                item.big ? "sm:col-span-2 lg:col-span-1 lg:row-span-2 flex flex-col justify-between" : ""
              }`}
            >
              <div>
                <item.icon
                  size={item.big ? 34 : 26}
                  className="text-gold-400 mb-5 transition-transform group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
                <h3 className={`font-display ${item.big ? "text-2xl" : "text-xl"} mb-2.5`}>{item.title}</h3>
                <p className="text-sand-50/70 text-[15px] leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
