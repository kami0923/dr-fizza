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

        <div className="grid gap-8 lg:grid-cols-2 items-start">
          {/* Left: narrative paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center lg:pr-8"
          >
            <p className="text-[15px] leading-relaxed text-teal-900/70 mb-6">
              From the first assessment to your final session, every technique is chosen for you —
              not off a template. We take time to understand how you move, where it hurts, and what
              recovery looks like in your daily life.
            </p>
            <p className="text-[15px] leading-relaxed text-teal-900/70 mb-6">
              That might mean gentle spinal adjustments, trigger-point release with fine needles,
              suction-based cupping to release fascia, or targeted electrical stimulation to rebuild
              strength. Each tool has its place, and we use only what your recovery needs.
            </p>
            <p className="text-[15px] leading-relaxed text-teal-900/70">
              The result: less pain, better movement, and the confidence to get back to what you
              love.
            </p>
          </motion.div>

          {/* Right: service list as descriptive items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {SERVICES_WITH_IMAGES.map((service) => {
              const Icon = ICONS[service.title] || Sparkles;
              return (
                <div key={service.title} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 mt-[3px]">
                    <Icon size={18} strokeWidth={2} className="text-teal-600 group-hover:text-teal-800 transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-teal-900 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-teal-900/60 mt-0.5">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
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