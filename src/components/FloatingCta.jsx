import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SITE, whatsappLink } from "../data/site";

const GREETING = `Assalam-o-Alaikum ${SITE.doctor}, I'd like to book a physiotherapy appointment.`;

// Floating WhatsApp shortcut — appears once the visitor starts scrolling.
export default function FloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          href={whatsappLink(GREETING)}
          target="_blank"
          rel="noopener noreferrer"
          className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-teal-800 px-4 py-3.5 text-sm font-semibold text-sand-50 shadow-lift transition-colors hover:bg-teal-700 sm:bottom-7 sm:right-7"
          aria-label="Chat with Dr. Fizza on WhatsApp"
        >
          <span className="absolute inset-0 -z-10 rounded-full bg-teal-500/40 animate-pulse-soft" aria-hidden="true" />
          <MessageCircle size={20} className="transition-transform group-hover:scale-110" />
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
