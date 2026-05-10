import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 240, suffix: "+", label: "Products shipped" },
  { value: 99.99, suffix: "%", label: "Platform uptime", decimals: 2 },
  { value: 38, suffix: "M+", label: "Users served" },
  { value: 14, suffix: "x", label: "Avg. ROI delivered" },
];

function Counter({ to, suffix, decimals = 0 }: { to: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setV(to * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}

export function WhyUs() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-xs uppercase tracking-[0.3em] text-cyan">Why us</div>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl text-gradient">
              Outcomes, not just outputs.
            </h2>
            <p className="mt-5 max-w-lg text-white/60">
              We pair senior engineering with cinematic design to ship products that move metrics.
              Every engagement comes with measurable KPIs and a transparent operating cadence.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-5">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass rounded-2xl p-5"
                >
                  <div className="text-3xl font-semibold tracking-tight text-gradient-brand md:text-4xl">
                    <Counter to={s.value} suffix={s.suffix} decimals={s.decimals} />
                  </div>
                  <div className="mt-1 text-xs text-white/60">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-strong relative overflow-hidden rounded-3xl p-8"
          >
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-violet/30 blur-3xl" />
            <div className="relative">
              <div className="text-sm text-white/60">Client satisfaction</div>
              <div className="mt-2 flex items-end gap-3">
                <div className="text-6xl font-semibold tracking-tight text-white">4.97</div>
                <div className="pb-2 text-sm text-cyan">/ 5.00</div>
              </div>
              <div className="mt-8 space-y-4">
                {["Engineering quality", "Design craft", "Communication", "Delivery speed"].map((k, i) => (
                  <div key={k}>
                    <div className="mb-1 flex justify-between text-xs text-white/60">
                      <span>{k}</span>
                      <span>{[98, 96, 99, 95][i]}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${[98, 96, 99, 95][i]}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2 + i * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary via-violet to-cyan"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-cyan" />
                <div>
                  <div className="text-sm font-medium">SOC 2 · ISO 27001</div>
                  <div className="text-xs text-white/50">Enterprise-grade security baked in.</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
