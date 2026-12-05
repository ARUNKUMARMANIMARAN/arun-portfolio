
import { ChevronRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        {/* Brand */}
        <a
          href="#home"
          className="text-sm font-black tracking-widest"
        >
          ARUN<span className="text-cyan-400">.</span>SEC
        </a>

        {/* Copyright */}
        <p className="text-[10px] text-slate-600">
          © 2026 Arun Kumar Manimaran. Cybersecurity & Infrastructure.
        </p>

        {/* Back to Top */}
        <a
          href="#home"
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 transition hover:text-cyan-300"
        >
          Back to Top
          <ChevronRight size={13} className="-rotate-90" />
        </a>
      </div>
    </footer>
  );
}