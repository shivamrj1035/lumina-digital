import { motion } from "framer-motion";

const items = [
  { name: "Ava Chen", role: "CTO, Lumen AI", quote: "Nexora delivered in 6 weeks what our internal team estimated at 6 months. The motion design alone is industry-leading." },
  { name: "Marcus Hill", role: "VP Product, Northwind", quote: "They operate like a senior product team — opinionated, fast, and obsessed with the details." },
  { name: "Priya Raman", role: "Founder, Helio", quote: "Our retention jumped 41% after the rebuild. The new product literally feels like the future." },
  { name: "Daniel Park", role: "Head of Eng, Strato", quote: "Rock-solid architecture, beautiful UI, zero-drama delivery. Hire them yesterday." },
  { name: "Sofia Almeida", role: "COO, Vesta", quote: "From AI roadmap to production rollout, they own the entire stack." },
  { name: "Liam O'Connor", role: "CEO, Drift", quote: "The most talented studio we've worked with in a decade." },
];

function Card({ q, n, r }: { q: string; n: string; r: string }) {
  return (
    <div className="glass mx-3 w-[360px] shrink-0 rounded-2xl p-6">
      <div className="text-sm leading-relaxed text-white/80">"{q}"</div>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary via-violet to-cyan" />
        <div>
          <div className="text-sm font-medium">{n}</div>
          <div className="text-xs text-white/50">{r}</div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const loop = [...items, ...items];
  return (
    <section className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 max-w-2xl"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-cyan">Testimonials</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl text-gradient">
            Loved by founders & Fortune 500s.
          </h2>
        </motion.div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max marquee">
          {loop.map((t, i) => <Card key={i} q={t.quote} n={t.name} r={t.role} />)}
        </div>
      </div>
    </section>
  );
}
