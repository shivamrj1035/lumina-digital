import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const links = [
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Process", href: "#process" },
  { label: "Tech", href: "#tech" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 200], [6, 18]);
  const bg = useTransform(scrollY, [0, 200], ["rgba(5,8,22,0.2)", "rgba(5,8,22,0.65)"]);
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, []);

  return (
    <motion.header
      style={{ backdropFilter: blur.get() ? `blur(${blur.get()}px)` : undefined, background: bg }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="group flex items-center gap-2">
          <div className="relative h-7 w-7">
            <div className="absolute inset-0 rounded-md bg-gradient-to-br from-primary via-violet to-cyan opacity-90 blur-[6px]" />
            <div className="absolute inset-0 rounded-md bg-gradient-to-br from-primary via-violet to-cyan" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-white">Nexora<span className="text-cyan">.</span></span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(l => (
            <a key={l.href} href={l.href}
               className="text-sm text-white/70 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact"
             className="hidden md:inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/90 transition hover:bg-white/10">
            Book a call
          </a>
          <a href="#contact"
             className="relative inline-flex items-center rounded-full px-4 py-2 text-sm font-medium text-white">
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-violet to-cyan opacity-90" />
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-violet to-cyan blur-md opacity-60" />
            <span className="relative">Get started</span>
          </a>
          <button onClick={() => setOpen(o => !o)} className="md:hidden text-white/80" aria-label="Toggle menu">
            <div className="h-0.5 w-5 bg-white mb-1" />
            <div className="h-0.5 w-5 bg-white mb-1" />
            <div className="h-0.5 w-5 bg-white" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/5 bg-background/90 backdrop-blur-xl">
          <div className="flex flex-col gap-1 px-6 py-4">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                 className="rounded-md px-2 py-2 text-sm text-white/80 hover:bg-white/5">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </motion.header>
  );
}
