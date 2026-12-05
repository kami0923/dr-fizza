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
          className="mb-12 grid items-end gap-5 lg:grid-cols-[1fr_420px]"
        >
          <div>
            <p className="eyebrow">Our Services</p>
            <h2 className="heading-lg mt-3 max-w-xl">Every treatment built around your body.</h2>
          </div>
          <p className="text-[15px] leading-[1.8] text-teal-900/60 lg:pb-1">
            Dr. Fizza combines hands-on manual therapy, electrotherapy, dry needling and cupping
            into one personalised plan — no guesswork, just evidence-based care that gets you moving
            again. Whether you&rsquo;re recovering from injury, surgery, or everyday wear, each
            session is designed around your goals, your timeline and your body.
          </p>
        </motion.div>

        <div className="space-y-5 lg:space-y-6">
          {SERVICES_WITH_IMAGES.map((service, i) => {
            const Icon = ICONS[service.title] || Sparkles;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative grid overflow-hidden rounded-[24px] border border-teal-900/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/50 hover:shadow-card sm:min-h-[280px] sm:grid-cols-[56%_44%] lg:min-h-[300px] lg:grid-cols-[58%_42%]"
              >
                <div className="flex flex-col justify-center px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-400/15 text-gold-700">
                      <Icon size={17} strokeWidth={1.9} />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-700">
                      0{i + 1} / Treatment
                    </span>
                  </div>
                  <h3 className="mb-3 font-display text-[22px] leading-tight text-teal-900 sm:text-2xl lg:text-[30px]">
                    {service.title}
                  </h3>
                  <p className="max-w-xl text-[13px] leading-[1.75] text-teal-900/65 sm:text-[14.5px] lg:text-[15px]">
                    {service.description}
                  </p>
                </div>
                <div className="relative mx-3 mb-3 h-[220px] overflow-hidden rounded-[18px] sm:mx-0 sm:mb-0 sm:ml-0 sm:h-full sm:m-4 sm:ml-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-teal-950/15 via-transparent to-teal-950/5" />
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