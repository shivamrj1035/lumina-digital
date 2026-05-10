import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

function Particles() {
  const dots = useMemo(
    () => Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      d: 3 + Math.random() * 8,
      delay: Math.random() * 6,
      dur: 8 + Math.random() * 10,
    })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map(d => (
        <motion.span
          key={d.id}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 0.7, 0], y: [-10, -60, -120] }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.d,
            height: d.d,
            background: "radial-gradient(circle, rgba(147,197,253,0.9), rgba(139,92,246,0))",
          }}
          className="absolute rounded-full"
        />
      ))}
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mx.set((e.clientX - cx) / cx);
      my.set((e.clientY - cy) / cy);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const floatX = useTransform(sx, [-1, 1], [-20, 20]);
  const floatY = useTransform(sy, [-1, 1], [-15, 15]);
  const floatXr = useTransform(sx, [-1, 1], [20, -20]);
  const floatYr = useTransform(sy, [-1, 1], [15, -15]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden pt-24">
      <div className="absolute inset-0 grid-bg" />
      <div className="aurora" />
      <Particles />
      <div className="noise absolute inset-0" />

      <motion.div style={{ y, scale, opacity }} className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-white/80"
        >
          <Sparkles className="h-3.5 w-3.5 text-cyan" />
          Engineering tomorrow's digital products
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="max-w-5xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl lg:text-[88px]"
        >
          <span className="text-gradient">Building Future-Ready</span>
          <br />
          <span className="text-gradient-brand">Digital Experiences</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-7 max-w-2xl text-pretty text-base text-white/70 md:text-lg"
        >
          We design, engineer and scale software, AI and cloud platforms for ambitious teams.
          Cinematic interfaces. Production-grade architecture. Measurable outcomes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a href="#contact" className="group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white">
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-violet to-cyan" />
            <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-violet to-cyan opacity-50 blur-xl transition group-hover:opacity-80" />
            <span className="relative">Start a project</span>
            <ArrowRight className="relative h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
          <a href="#products" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-white/90 transition hover:bg-white/10">
            Explore products
          </a>
        </motion.div>

        {/* Floating glass cards */}
        <div className="relative mt-24 hidden h-72 w-full max-w-5xl md:block">
          <motion.div
            style={{ x: floatX, y: floatY }}
            className="glass-strong glow-blue absolute left-2 top-2 w-64 rounded-2xl p-5 text-left"
          >
            <div className="text-xs uppercase tracking-wider text-cyan">Cloud</div>
            <div className="mt-2 text-lg font-semibold">Auto-scaling infra</div>
            <div className="mt-1 text-xs text-white/60">99.99% uptime, multi-region edge.</div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div initial={{ width: 0 }} animate={{ width: "84%" }} transition={{ duration: 1.6, delay: 0.6 }} className="h-full bg-gradient-to-r from-primary to-cyan" />
            </div>
          </motion.div>

          <motion.div
            style={{ x: floatXr, y: floatYr }}
            className="glass-strong glow-violet absolute right-4 top-10 w-72 rounded-2xl p-5 text-left"
          >
            <div className="text-xs uppercase tracking-wider text-violet">AI</div>
            <div className="mt-2 text-lg font-semibold">Autonomous agents</div>
            <div className="mt-1 text-xs text-white/60">From insight to action in seconds.</div>
            <div className="mt-4 grid grid-cols-3 gap-1.5">
              {[...Array(9)].map((_, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: [0.2, 0.9, 0.3] }}
                  transition={{ duration: 2, delay: i * 0.08, repeat: Infinity }}
                  className="h-5 rounded-sm bg-gradient-to-br from-violet to-primary" />
              ))}
            </div>
          </motion.div>

          <motion.div
            style={{ x: floatX, y: floatYr }}
            className="glass-strong glow-cyan absolute bottom-0 left-1/2 w-72 -translate-x-1/2 rounded-2xl p-5 text-left"
          >
            <div className="text-xs uppercase tracking-wider text-primary">Product</div>
            <div className="mt-2 text-lg font-semibold">Cinematic interfaces</div>
            <div className="mt-1 text-xs text-white/60">Apple-grade motion & polish.</div>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-white/60">
              <span className="h-2 w-2 rounded-full bg-cyan animate-pulse" /> Live build · v4.2
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll hint */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/40">
        Scroll
      </div>
    </section>
  );
}
