import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

function Field({ label, type = "text", textarea = false, value, onChange }: {
  label: string; type?: string; textarea?: boolean;
  value: string; onChange: (v: string) => void;
}) {
  const [focus, setFocus] = useState(false);
  const filled = value.length > 0;
  return (
    <div className="relative">
      <label className={`pointer-events-none absolute left-4 transition-all ${focus || filled ? "top-1.5 text-[10px] text-cyan" : "top-4 text-sm text-white/50"}`}>
        {label}
      </label>
      {textarea ? (
        <textarea
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-3 pt-6 text-sm text-white outline-none transition focus:border-primary/60 focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)]"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-2 pt-6 text-sm text-white outline-none transition focus:border-primary/60 focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)]"
        />
      )}
    </div>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName(""); setEmail(""); setCompany(""); setMsg("");
    }, 3500);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <div className="aurora opacity-50" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xs uppercase tracking-[0.3em] text-cyan">Contact</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl text-gradient">
            Let's build something extraordinary.
          </h2>
          <p className="mt-5 max-w-md text-white/60">
            Tell us about your product, your team and your timeline. We respond within one business day.
          </p>

          <div className="mt-10 space-y-4">
            {[
              "Senior product team from day one",
              "Fixed-scope or embedded engagements",
              "NDA, SOC 2 ready, global delivery",
            ].map((t) => (
              <div key={t} className="flex items-center gap-3 text-sm text-white/80">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-primary to-cyan">
                  <Check className="h-3.5 w-3.5 text-white" />
                </span>
                {t}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong relative overflow-hidden rounded-3xl p-8"
        >
          <div className="space-y-4">
            <Field label="Your name" value={name} onChange={setName} />
            <Field label="Email" type="email" value={email} onChange={setEmail} />
            <Field label="Company" value={company} onChange={setCompany} />
            <Field label="Project details" textarea value={msg} onChange={setMsg} />
          </div>
          <button
            type="submit"
            className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3.5 text-sm font-medium text-white"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary via-violet to-cyan" />
            <span className="absolute -inset-1 bg-gradient-to-r from-primary via-violet to-cyan opacity-50 blur-xl transition group-hover:opacity-80" />
            <span className="relative">Send message</span>
            <ArrowRight className="relative h-4 w-4 transition group-hover:translate-x-0.5" />
          </button>

          <AnimatePresence>
            {sent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-cyan/30 bg-cyan/10 px-4 py-3 text-sm text-cyan"
              >
                <Check className="h-4 w-4" /> Message sent — we'll be in touch shortly.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}
