import { GitBranch, MessageCircle, Linkedin2Icon, Send } from "lucide-react";
import { Globe, AtSign, Briefcase } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="relative h-7 w-7">
              <div className="absolute inset-0 rounded-md bg-gradient-to-br from-primary via-violet to-cyan blur-[6px] opacity-90" />
              <div className="absolute inset-0 rounded-md bg-gradient-to-br from-primary via-violet to-cyan" />
            </div>
            <span className="text-sm font-semibold tracking-tight">Nexora<span className="text-cyan">.</span></span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/55">
            Engineering future-ready digital experiences for ambitious teams worldwide.
          </p>
        </div>

        {[
          { title: "Company", items: ["About", "Careers", "Blog", "Press"] },
          { title: "Services", items: ["Web", "Mobile", "AI", "Cloud"] },
          { title: "Legal",   items: ["Privacy", "Terms", "Security", "Cookies"] },
        ].map(col => (
          <div key={col.title}>
            <div className="text-xs uppercase tracking-[0.3em] text-white/40">{col.title}</div>
            <ul className="mt-4 space-y-2">
              {col.items.map(i => (
                <li key={i}>
                  <a className="group inline-flex items-center text-sm text-white/70 transition hover:text-white" href="#">
                    <span className="relative">
                      {i}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-primary to-cyan transition-all duration-300 group-hover:w-full" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="text-xs text-white/40">© {new Date().getFullYear()} Nexora Labs. All rights reserved.</div>
        <div className="flex items-center gap-3">
          {[Github, Twitter, Linkedin, Send].map((I, i) => (
            <a key={i} href="#"
               className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition hover:text-white">
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-violet opacity-0 blur-md transition group-hover:opacity-60" />
              <I className="relative h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
