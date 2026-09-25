import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";

const SERVICES = [
  "Orthopedic rehabilitation",
  "Post-surgical recovery",
  "Sports injury care",
  "Neurological rehab",
  "Chronic pain management",
  "Geriatric mobility",
  "Not sure yet",
];

const WHATSAPP_NUMBER = "923339780749"; // 0333-9780749 in international format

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
      setError("Please share your name and phone number so Dr. Afshan can confirm your visit.");
      return;
    }
    setError("");

    const lines = [
      `Assalam-o-Alaikum Dr. Afshan, I'd like to book an appointment.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      form.date ? `Preferred date: ${form.date}` : null,
      form.time ? `Preferred time: ${form.time}` : null,
      form.message ? `Note: ${form.message}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="booking" className="mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-gold-600 font-semibold text-sm">Book a visit</p>
          <h2 className="font-display text-4xl sm:text-5xl text-teal-900 mt-3 leading-[1.1] text-balance">
            Let's plan your recovery.
          </h2>
          <p className="text-teal-900/70 text-[16px] mt-5 leading-relaxed max-w-sm">
            Share a few details and it'll open a WhatsApp message to Dr. Afshan with
            everything filled in — she'll confirm your slot directly.
          </p>

          <div className="mt-10 space-y-5">
            <ContactRow icon={Phone} label="0333-9780749" />
            <ContactRow icon={Mail} label="afshansahi187@gmail.com" />
            <ContactRow icon={MapPin} label="Islamabad, Pakistan" />
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-sand-50 border border-teal-900/10 rounded-3xl p-7 sm:p-9 shadow-[0_20px_60px_-25px_rgba(18,70,63,0.35)]"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Full name" required>
              <input
                type="text"
                value={form.name}
                onChange={update("name")}
                placeholder="Your name"
                className="input"
              />
            </Field>
            <Field label="Phone number" required>
              <input
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                placeholder="03XX-XXXXXXX"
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

          {error && <p className="text-sm text-rose-600 mt-4">{error}</p>}

          <button
            type="submit"
            className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-teal-800 text-sand-50 py-3.5 font-semibold hover:bg-teal-700 transition-colors"
          >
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
          <p className="text-xs text-teal-900/45 mt-3 text-center">
            This opens WhatsApp with your details pre-filled — nothing is sent automatically.
          </p>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, children, required, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium text-teal-900/80">
        {label} {required && <span className="text-gold-600">*</span>}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function ContactRow({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-3 text-teal-900/80">
      <span className="h-9 w-9 rounded-full bg-teal-50 border border-teal-200/70 flex items-center justify-center shrink-0">
        <Icon size={16} className="text-teal-700" />
      </span>
      <span className="text-[15px]">{label}</span>
    </div>
  );
}
