import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { BOOK_LINK, NAV_LINKS, SITE, whatsappLink } from "../data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  // solid/blurred navbar once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section currently in view
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // lock background scroll + allow Esc to close the mobile drawer
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-teal-900/10 bg-sand-50/95 shadow-lg backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* reading progress */}
      <motion.span
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 block h-[3px] origin-left bg-gradient-to-r from-teal-600 via-gold-500 to-teal-600"
        aria-hidden="true"
      />

      <nav className="container-page flex h-[4.5rem] items-center justify-between gap-4 sm:h-20 px-4 sm:px-0">
        <a href="#top" className="flex items-center gap-3 rounded-2xl px-3 py-2 bg-white/80 backdrop-blur-sm border border-teal-900/10 hover:bg-white/90 transition-all" aria-label={`${SITE.doctor} — home`}>
          <Logo size="sm" />
          <span className="hidden sm:inline">
            <span className="block font-display text-sm font-semibold tracking-tight text-teal-900">
              Dr. Fizza, DPT, M.OMPT
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-gold-600">
              Dr. Fizza Physiotherapy Clinic
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-2 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`group relative inline-flex rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    isActive ? "text-teal-800" : "text-teal-900/75 hover:text-teal-700"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-4 bottom-0.5 h-[1.5px] origin-left rounded-full bg-gradient-to-r from-gold-500 to-gold-600 transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 rounded-xl border border-teal-900/20 bg-white/80 px-4 py-2.5 text-sm font-semibold text-teal-900 backdrop-blur-sm transition-all hover:border-teal-600/50 hover:bg-white hover:shadow-sm"
          >
            <Phone size={15} className="text-teal-600" />
            <span className="hidden sm:inline">{SITE.phoneDisplay}</span>
            <span className="sm:hidden text-teal-600">📞</span>
          </a>
          <a href={BOOK_LINK.href} className="btn-primary group px-6 py-2.5 text-sm font-semibold">
            {BOOK_LINK.label}
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-teal-900/20 bg-white/80 text-teal-900 backdrop-blur-sm transition-all hover:bg-white hover:shadow-sm lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={open}
        >
          <Menu size={22} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] lg:hidden"
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              className="absolute inset-0 h-full w-full cursor-default bg-teal-950/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col overflow-y-auto bg-gradient-to-b from-teal-900 via-teal-900 to-teal-950 px-6 pb-10 pt-8 text-sand-50 shadow-2xl border-l border-teal-900/20"
            >
              <div className="flex items-center justify-between">
                <Logo tone="light" size="sm" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-full border border-sand-50/20 p-2 text-sand-50/90 transition-colors hover:bg-white/10"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-8 h-px w-full bg-gradient-to-r from-gold-400/70 to-transparent" />

              <ul className="mt-8 flex flex-col gap-2">
                {NAV_LINKS.map((link, i) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-4 rounded-xl px-4 py-3 text-lg font-display transition-all duration-300 hover:bg-white/[0.05] hover:text-sand-50"
                    >
                      <span className="w-8 text-gold-500 font-display text-sm">{i + 1}</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-3 text-sm text-sand-50/75">
                <a href={SITE.phoneHref} className="flex items-center gap-3 hover:text-sand-50">
                  <Phone size={15} className="text-gold-400" /> {SITE.phoneDisplay}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 break-all hover:text-sand-50"
                >
                  <Mail size={15} className="text-gold-400" /> {SITE.email}
                </a>
                <p className="flex items-center gap-3">
                  <MapPin size={15} className="text-gold-400" /> {SITE.location}
                </p>
              </div>

              <div className="mt-auto space-y-3 pt-10">
                <a
                  href={BOOK_LINK.href}
                  onClick={() => setOpen(false)}
                  className="btn-gold w-full py-3.5 text-sm"
                >
                  {BOOK_LINK.label}
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href={whatsappLink(
                    `Assalam-o-Alaikum ${SITE.doctor}, I'd like to ask about an appointment.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full border border-sand-50/25 py-3.5 text-sm text-sand-50 hover:bg-white/10"
                >
                  <MessageCircle size={16} /> WhatsApp instead
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
