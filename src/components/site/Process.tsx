import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Compass, Map, PenTool, Code, Rocket, LifeBuoy } from "lucide-react";

const steps = [
  { icon: Compass, title: "Discovery",  desc: "We map your vision, users and constraints." },
  { icon: Map,     title: "Planning",   desc: "Clear scope, milestones and success metrics." },
  { icon: PenTool, title: "Design",     desc: "Cinematic prototypes, ready for production." },
  { icon: Code,    title: "Development",desc: "Senior engineers shipping in weekly drops." },
  { icon: Rocket,  title: "Deployment", desc: "Zero-downtime releases on global edge." },
  { icon: LifeBuoy,title: "Support",    desc: "24/7 monitoring, iteration and growth." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section id="process" ref={ref} className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-cyan">Process</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl text-gradient">
            A six-step path to launch.
          </h2>
        </motion.div>

        <div className="relative">
          {/* line */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10 md:block hidden" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-primary via-violet to-cyan shadow-[0_0_20px_rgba(139,92,246,0.7)] md:block"
          />

          <ul className="space-y-10 md:space-y-16">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const left = i % 2 === 0;
              return (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative grid grid-cols-1 items-center gap-6 md:grid-cols-2 ${left ? "" : "md:[&>*:first-child]:order-2"}`}
                >
                  <div className={`glass rounded-2xl p-6 ${left ? "md:text-right" : ""}`}>
                    <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet text-white ${left ? "md:float-right md:ml-3" : ""}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="clear-both">
                      <div className="text-xs text-white/40">Step {String(i + 1).padStart(2, "0")}</div>
                      <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
                      <p className="mt-1 text-sm text-white/60">{s.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:block" />
                  <span className="absolute left-1/2 top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_24px_rgba(59,130,246,0.9)] md:block" />
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
