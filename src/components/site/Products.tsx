import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const products = [
  {
    name: "Nexora Cloud",
    tag: "Platform",
    desc: "A serverless edge platform with auto-scaling, observability and one-click deploys.",
    color: "from-primary via-violet to-cyan",
  },
  {
    name: "Helix AI",
    tag: "Intelligence",
    desc: "Build, train and ship autonomous agents with built-in evals and guardrails.",
    color: "from-violet via-primary to-cyan",
  },
  {
    name: "Pulse Analytics",
    tag: "Insight",
    desc: "Real-time product analytics with cinematic dashboards and AI summaries.",
    color: "from-cyan via-primary to-violet",
  },
  {
    name: "Forge DevKit",
    tag: "Developer",
    desc: "An opinionated toolchain for shipping production-grade SaaS in days.",
    color: "from-primary via-cyan to-violet",
  },
];

function ProductMock({ color, name }: { color: string; name: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120]">
      <div className={`absolute -inset-20 bg-gradient-to-br ${color} opacity-30 blur-3xl`} />
      <div className="relative flex h-full flex-col p-6">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <div className="mt-6 grid flex-1 grid-cols-3 gap-3">
          <div className="col-span-2 rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <div className="text-[10px] uppercase tracking-widest text-white/40">{name}</div>
            <div className="mt-2 h-2 w-1/2 rounded-full bg-gradient-to-r from-primary to-cyan" />
            <div className="mt-2 h-2 w-3/4 rounded-full bg-white/10" />
            <div className="mt-2 h-2 w-2/3 rounded-full bg-white/10" />
            <div className="mt-6 grid grid-cols-3 gap-2">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 10 }}
                  whileInView={{ height: 20 + (i * 11) % 50 }}
                  transition={{ duration: 1, delay: i * 0.08 }}
                  className="rounded-md bg-gradient-to-t from-violet/40 to-cyan/40"
                />
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="text-[10px] text-white/40">Live</div>
            <div className="mt-2 text-2xl font-semibold text-white">98.7</div>
            <div className="mt-1 text-[10px] text-cyan">+12.4%</div>
            <div className="mt-4 h-16 rounded-md bg-gradient-to-br from-primary/30 to-violet/20" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Products() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section id="products" ref={ref} className="relative h-[400vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="aurora opacity-60" />

        <div className="relative w-full">
          <div className="mx-auto max-w-7xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 flex items-end justify-between"
            >
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-cyan">Products</div>
                <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight md:text-5xl text-gradient">
                  Premium tooling, crafted in-house.
                </h2>
              </div>
              <div className="hidden text-sm text-white/40 md:block">Scroll →</div>
            </motion.div>
          </div>

          <motion.div style={{ x }} className="flex gap-6 pl-[calc((100vw-80rem)/2+1.5rem)] pr-12 will-change-transform">
            {products.map((p) => (
              <div key={p.name} className="w-[80vw] max-w-[860px] shrink-0">
                <div className="grid h-[460px] grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="glass-strong flex flex-col justify-between rounded-2xl p-8">
                    <div>
                      <div className="text-xs uppercase tracking-[0.3em] text-white/50">{p.tag}</div>
                      <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{p.name}</h3>
                      <p className="mt-4 text-white/70">{p.desc}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <a className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-sm text-white/90 hover:bg-white/10">Learn more</a>
                      <a className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-black">Try it</a>
                    </div>
                  </div>
                  <ProductMock color={p.color} name={p.name} />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
