import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { BOOK_LINK, NAV_LINKS, SITE, whatsappLink } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-teal-950 pt-16 pb-8 text-sand-50/80">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-[22rem] w-[22rem] rounded-full bg-teal-700/25 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-[20rem] w-[20rem] rounded-full bg-gold-500/15 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />
      </div>

      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-12 border-b border-sand-50/10 pb-12 lg:flex-row">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-5 text-sm leading-relaxed text-sand-50/60">
              Personalised physiotherapy and rehabilitation care in Islamabad — helping patients
              move, recover and live without limits.
            </p>
            <a
              href={whatsappLink(
                `Assalam-o-Alaikum ${SITE.doctor}, I'd like to book an appointment.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-6 border border-sand-50/25 px-5 py-3 text-sm text-sand-50 transition-colors hover:border-gold-400/60 hover:bg-white/10"
            >
              <MessageCircle size={16} className="text-gold-400" />
              Message on WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-1 gap-9 text-sm sm:grid-cols-2 sm:gap-16">
            <nav aria-label="Footer navigation">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-400">
                Explore
              </p>
              <ul className="space-y-2.5 text-sand-50/70">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="transition-colors hover:text-sand-50">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={BOOK_LINK.href} className="transition-colors hover:text-sand-50">
                    {BOOK_LINK.label}
                  </a>
                </li>
              </ul>
            </nav>

            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-400">
                Contact
              </p>
              <ul className="space-y-3 text-sand-50/70">
                <li>
                  <a href={SITE.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-sand-50">
                    <Phone size={14} className="text-gold-400/80" /> {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex items-center gap-2.5 break-all transition-colors hover:text-sand-50"
                  >
                    <Mail size={14} className="text-gold-400/80" /> {SITE.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin size={14} className="text-gold-400/80" /> {SITE.location}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-7 sm:flex-row">
          <p className="text-center text-xs text-sand-50/45 sm:text-left">
            © {year} {SITE.doctor}, {SITE.credential} · {SITE.clinic}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-xs font-semibold text-sand-50/60 transition-colors hover:text-sand-50"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sand-50/20">
              <ArrowUp size={13} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
