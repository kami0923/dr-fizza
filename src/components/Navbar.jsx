import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#journey", label: "Journey" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#booking", label: "Book a visit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-sand-50/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(18,36,32,0.08)]" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-20 flex items-center justify-between">
        <a href="#top" className="focus-visible:outline-none">
          <Logo />
        </a>

        <ul className="hidden lg:flex items-center gap-9 font-medium text-[15px] text-teal-900/90">
          {LINKS.slice(0, -1).map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative py-1 hover:text-teal-600 transition-colors group">
                {l.label}
                <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-gold-500 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#booking"
          className="hidden lg:inline-flex items-center rounded-full bg-teal-800 text-sand-50 px-5 py-2.5 text-sm font-semibold hover:bg-teal-700 transition-colors"
        >
          Book a visit
        </a>

        <button
          className="lg:hidden text-teal-900 p-2"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={26} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-teal-900/40 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute right-0 top-0 h-full w-[78%] max-w-xs bg-sand-50 shadow-2xl px-7 py-7 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-10">
                <Logo />
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 text-teal-900">
                  <X size={24} />
                </button>
              </div>
              <ul className="flex flex-col gap-6 font-display text-2xl text-teal-900">
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onClick={() => setOpen(false)}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8 text-sm text-teal-900/70">
                <p>Islamabad, Pakistan</p>
                <p className="mt-1">0333-9780749</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
