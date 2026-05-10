import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Code2, Smartphone, Cloud, Cpu, Palette, Boxes, Workflow, Rocket,
} from "lucide-react";

const services = [
  { icon: Code2,      title: "Web Development",     desc: "High-performance Next.js & TanStack apps engineered for speed.", color: "from-primary to-cyan" },
  { icon: Smartphone, title: "Mobile Apps",         desc: "Native-feeling iOS & Android with shared design systems.",       color: "from-violet to-primary" },
  { icon: Boxes,      title: "SaaS Development",    desc: "Multi-tenant platforms with billing, auth and observability.",   color: "from-cyan to-violet" },
  { icon: Palette,    title: "UI/UX Design",        desc: "Cinematic interfaces that move users through every step.",       color: "from-primary to-violet" },
  { icon: Cpu,        title: "AI Automation",       desc: "Agents and copilots that automate the boring work.",             color: "from-violet to-cyan" },
  { icon: Cloud,      title: "Cloud Solutions",     desc: "AWS, GCP and edge deployments built for global scale.",          color: "from-cyan to-primary" },
  { icon: Workflow,   title: "DevOps",              desc: "CI/CD, IaC and SRE practices baked into every release.",         color: "from-primary to-cyan" },
  { icon: Rocket,     title: "Digital Transformation", desc: "Modernize legacy stacks into measurable business velocity.",   color: "from-violet to-primary" },
];

function ServiceCard({ s, i }: { s: typeof services[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 15 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };
  const Icon = s.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: i * 0.05 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20"
      >
        <div className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${s.color} opacity-0 blur-2xl transition group-hover:opacity-30`} />
        <div className="relative">
          <div className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-white shadow-lg`}>
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>
          <div className="mt-6 flex items-center gap-1 text-xs text-white/40 transition group-hover:text-white/80">
            Learn more <span className="transition group-hover:translate-x-0.5">→</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-cyan">Services</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl text-gradient">
            Everything you need to ship the future.
          </h2>
          <p className="mt-4 text-white/60">
            A full-stack team of engineers, designers and strategists embedded into your roadmap.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => <ServiceCard key={s.title} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
