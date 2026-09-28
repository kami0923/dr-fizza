import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SERVICES, SITE, whatsappLink } from "../data/site";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: SERVICES[0],
    date: "",
    time: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError(`Please share your name and phone number so ${SITE.doctor} can confirm your visit.`);
      return;
    }
    setError("");

    const lines = [
      `Assalam-o-Alaikum ${SITE.doctor}, I'd like to book an appointment.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      form.date ? `Preferred date: ${form.date}` : null,
      form.time ? `Preferred time: ${form.time}` : null,
      form.message ? `Note: ${form.message}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="booking" className="section-y relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-24 top-10 h-[24rem] w-[24rem] rounded-full bg-gold-300/30 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-teal-200/40 blur-3xl" />
      </div>

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">Book a visit</p>
            <h2 className="heading-lg mt-3">Let's plan your recovery.</h2>
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-teal-900/70">
              Share a few details and it'll open a WhatsApp message to {SITE.doctor} with
              everything filled in — she'll confirm your slot directly.
            </p>

            <div className="mt-9 space-y-3">
              <ContactCard
                icon={Phone}
                label="Call or text"
                value={SITE.phoneDisplay}
                href={SITE.phoneHref}
              />
              <ContactCard
                icon={MessageCircle}
                label="WhatsApp"
                value="Start a chat"
                href={whatsappLink(
                  `Assalam-o-Alaikum ${SITE.doctor}, I'd like to book an appointment.`,
                )}
                external
              />
              <ContactCard
                icon={Mail}
                label="Email"
                value={SITE.email}
                href={`mailto:${SITE.email}`}
              />
              <ContactCard icon={MapPin} label="Clinic" value={SITE.location} />
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-teal-200/70 bg-white/70 p-4 text-[13.5px] leading-relaxed text-teal-900/70 backdrop-blur">
              <Clock size={16} className="mt-0.5 shrink-0 text-gold-600" />
              Consultations are by appointment — pick a preferred date and time in the form and
              you'll get a confirmation message.
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="card p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-center gap-3 border-b border-teal-900/10 pb-5">
              <h3 className="font-display text-xl text-teal-900">Appointment request</h3>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11.5px] font-semibold text-teal-700">
                <MessageCircle size={12} /> via WhatsApp
              </span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Full name" required>
                <input
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                  autoComplete="name"
                  className="input"
                />
              </Field>
              <Field label="Phone number" required>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="03XX-XXXXXXX"
                  autoComplete="tel"
                  className="input"
                />
              </Field>
              <Field label="Service">
                <select value={form.service} onChange={update("service")} className="input">
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Preferred date">
                <input type="date" value={form.date} onChange={update("date")} className="input" />
              </Field>
              <Field label="Preferred time" className="sm:col-span-2">
                <input type="time" value={form.time} onChange={update("time")} className="input" />
              </Field>
              <Field label="Anything she should know" className="sm:col-span-2">
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  rows={3}
                  placeholder="Briefly describe your concern or injury"
                  className="input resize-none"
                />
              </Field>
            </div>

            {error && (
              <p role="alert" className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary mt-6 w-full py-4">
              {sent ? (
                <>
                  <CheckCircle2 size={18} /> Opened in WhatsApp
                </>
              ) : (
                <>
                  <Send size={17} /> Send appointment request
                </>
              )}
            </button>

            <p className="mt-3 text-center text-xs leading-relaxed text-teal-900/45">
              This opens WhatsApp with your details pre-filled — nothing is sent automatically.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon: Icon, label, value, href, external = false }) {
  const Wrapper = href ? "a" : "div";
  return (
    <Wrapper
      {...(href ? { href } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`flex items-center gap-4 rounded-2xl border border-teal-900/10 bg-white/70 p-4 backdrop-blur transition-all duration-300 ${
        href ? "hover:-translate-y-0.5 hover:border-gold-300/80 hover:bg-white hover:shadow-soft" : ""
      }`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
        <Icon size={17} />
      </span>
      <span className="leading-tight">
        <span className="block text-[11.5px] font-bold uppercase tracking-[0.14em] text-gold-600">
          {label}
        </span>
        <span className="mt-0.5 block break-all text-[15px] text-teal-900/85">{value}</span>
      </span>
    </Wrapper>
  );
}

function Field({ label, children, required, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-[13px] font-semibold text-teal-900/80">
        {label} {required && <span className="text-gold-600">*</span>}
      </span>
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}
