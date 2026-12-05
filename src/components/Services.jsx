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
      {/* backdrop blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-20 top-0 h-[30rem] w-[30rem] rounded-full bg-teal-100/30 blur-[100px]" />
        <div className="absolute -right-20 bottom-0 h-[28rem] w-[28rem] rounded-full bg-gold-100/25 blur-[100px]" />
      </div>

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl text-center"
        >
          <p className="eyebrow mx-auto">Our Services</p>
          <h2 className="heading-lg mt-3">Every treatment built around your body.</h2>
          <p className="mt-5 text-[15px] leading-relaxed text-teal-900/60 max-w-2xl mx-auto">
            Dr. Fizza combines hands-on manual therapy, electrotherapy, dry needling and cupping
            into one personalised plan — no guesswork, just evidence-based care that gets you moving
            again. Whether you&rsquo;re recovering from injury, surgery, or everyday wear, each
            session is designed around your goals, your timeline and your body.
          </p>
        </motion.div>

        <div className="space-y-16 lg:space-y-24">
          {SERVICES_WITH_IMAGES.map((service, i) => {
            const Icon = ICONS[service.title] || Sparkles;
            const imageLeft = i % 2 === 0;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group relative overflow-hidden flex-col lg:flex ${imageLeft ? "" : "lg:flex-row-reverse"} rounded-3xl border border-teal-900/10 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300/60 hover:shadow-card`}
              >
                <div className="relative h-48 lg:h-64 lg:w-[45%] shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 p-4 w-full lg:p-6">
                    <span className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 text-gold-300 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
                      <Icon size={14} strokeWidth={2} />
                      0{i + 1}
                    </span>
                  </div>
                </div>
                <div className="p-6 pt-5 lg:p-10 lg:pt-0 lg:w-[55%] flex flex-col justify-center">
                  <h3 className="mb-2 font-display text-xl text-teal-900 leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-teal-900/70">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 flex items-center justify-center">
          <a href="#booking" className="btn-primary group px-8 py-4">
            Book your session
            <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}