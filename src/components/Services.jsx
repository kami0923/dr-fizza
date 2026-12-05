import { motion } from "framer-motion";
import { Sparkles, Activity, Bone, Droplets, Hand, Zap } from "lucide-react";
import { SERVICES_WITH_IMAGES } from "../data/site";

const ICONS = {
  Acupuncture: Droplets,
  Chiropractor: Bone,
  Electrotherapy: Zap,
  "Manual Therapy": Hand,
  "Dry Needling": Droplets,
  "Dry Cupping": Activity,
  "Pain Management": Sparkles,
};

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-sand-100 py-20 sm:py-28 lg:py-32">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full bg-teal-100/40 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-[24rem] w-[24rem] rounded-full bg-gold-100/30 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />
      </div>

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-xl text-center"
        >
          <p className="eyebrow mx-auto">Our Services</p>
          <h2 className="heading-lg mt-3">
            Evidence-based physiotherapy, tailored to your recovery.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-teal-900/60">
            From hands-on manual therapy to electrotherapy and dry needling — every service is
            designed around your body, your goals and your timeline.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES_WITH_IMAGES.map((service, i) => {
            const Icon = ICONS[service.title] || Sparkles;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group card relative overflow-hidden rounded-4xl border border-teal-900/10 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300/60 hover:shadow-card"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <span className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 text-gold-300 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
                      <Icon size={14} strokeWidth={2} />
                      0{i + 1}
                    </span>
                  </div>
                </div>
                <div className="p-6 pt-5">
                  <h3 className="mb-2 font-display text-xl text-teal-900">{service.title}</h3>
                  <p className="text-[14.5px] leading-relaxed text-teal-900/70">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-16 flex items-center justify-center">
          <a
            href="#booking"
            className="btn-primary group px-8 py-4"
          >
            Book your session
            <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}