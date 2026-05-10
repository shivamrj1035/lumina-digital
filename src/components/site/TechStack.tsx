import { motion } from "framer-motion";

const tech = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "Go",
  "PostgreSQL", "Redis", "AWS", "GCP", "Cloudflare", "Docker",
  "Kubernetes", "Terraform", "OpenAI", "LangChain", "Stripe", "Figma",
];

export function TechStack() {
  const r1 = 200;
  const r2 = 320;
  const ring1 = tech.slice(0, 8);
  const ring2 = tech.slice(8);

  return (
    <section id="tech" className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-cyan">Tech stack</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl text-gradient">
            Built on the world's best.
          </h2>
        </motion.div>

        <div className="relative mx-auto h-[720px] w-full max-w-[760px]">
          {/* glow core */}
          <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary via-violet to-cyan blur-3xl opacity-60" />
          <div className="glass-strong absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="text-xs uppercase tracking-[0.3em] text-white/50">Nexora</div>
            <div className="text-lg font-semibold">Engine</div>
          </div>

          {/* orbit rings */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5"
               style={{ width: r1 * 2, height: r1 * 2 }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5"
               style={{ width: r2 * 2, height: r2 * 2 }} />

          {/* ring 1 */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 orbit"
               style={{ width: r1 * 2, height: r1 * 2 }}>
            {ring1.map((t, i) => {
              const a = (i / ring1.length) * Math.PI * 2;
              const x = Math.cos(a) * r1;
              const y = Math.sin(a) * r1;
              return (
                <div key={t} className="absolute left-1/2 top-1/2"
                     style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}>
                  <div className="counter-orbit glass rounded-full px-3 py-1.5 text-xs text-white/80 transition hover:scale-110 hover:text-white">
                    {t}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ring 2 */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 orbit"
               style={{ width: r2 * 2, height: r2 * 2, animationDuration: "32s", animationDirection: "reverse" }}>
            {ring2.map((t, i) => {
              const a = (i / ring2.length) * Math.PI * 2;
              const x = Math.cos(a) * r2;
              const y = Math.sin(a) * r2;
              return (
                <div key={t} className="absolute left-1/2 top-1/2"
                     style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}>
                  <div className="counter-orbit glass rounded-full px-3 py-1.5 text-xs text-white/80 transition hover:scale-110 hover:text-white"
                       style={{ animationDuration: "32s" }}>
                    {t}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
