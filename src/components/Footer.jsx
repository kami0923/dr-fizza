import Logo from "./Logo";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-teal-900 text-sand-50/80 pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-10 pb-10 border-b border-sand-50/10">
          <div>
            <Logo />
            <p className="text-sm mt-4 max-w-xs leading-relaxed text-sand-50/60">
              Personalized physiotherapy and rehabilitation care in Islamabad —
              helping patients move, recover and live without limits.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm">
            <div>
              <p className="text-gold-400 font-semibold mb-3">Explore</p>
              <ul className="space-y-2 text-sand-50/70">
                <li><a href="#about" className="hover:text-sand-50 transition-colors">About</a></li>
                <li><a href="#expertise" className="hover:text-sand-50 transition-colors">Expertise</a></li>
                <li><a href="#journey" className="hover:text-sand-50 transition-colors">Journey</a></li>
                <li><a href="#booking" className="hover:text-sand-50 transition-colors">Book a visit</a></li>
              </ul>
            </div>
            <div>
              <p className="text-gold-400 font-semibold mb-3">Contact</p>
              <ul className="space-y-2.5 text-sand-50/70">
                <li className="flex items-center gap-2"><Phone size={14} /> 0333-9780749</li>
                <li className="flex items-center gap-2"><Mail size={14} /> afshansahi187@gmail.com</li>
                <li className="flex items-center gap-2"><MapPin size={14} /> Islamabad, Pakistan</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="text-xs text-sand-50/40 pt-6">
          © {new Date().getFullYear()} Afshan Kamran, DPT · Aashii Physiotherapy & Rehab
        </p>
      </div>
    </footer>
  );
}
