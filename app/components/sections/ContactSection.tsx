
import {
  ArrowUpRight,
  Mail,
} from "lucide-react";

import { socialLinks } from "../../data/socials";
import { siteConfig } from "../../data/site";

// ----------------------------------------------------
// CONTACT SECTION
// ----------------------------------------------------

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden border-t border-white/[0.07] bg-[#07101f] px-6 py-28 lg:px-10"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-cyan-500/[0.06] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-4xl text-center">

        {/* SECTION LABEL */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-cyan-400/50" />

          <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-400">
            Establish Connection
          </p>

          <span className="h-px w-8 bg-cyan-400/50" />
        </div>

        {/* HEADING */}
        <h2 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
          Let&apos;s Build
          <span className="block text-cyan-400">
            Something.
          </span>
        </h2>

        {/* DESCRIPTION */}
        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
          Interested in cybersecurity, server infrastructure,
          technology projects, or collaboration? I&apos;d be glad
          to connect, exchange ideas, and explore opportunities.
        </p>

        {/* EMAIL BUTTON */}
        <a
          href={`mailto:${siteConfig.email}`}
          className="group mt-10 inline-flex items-center gap-3 border border-cyan-400/40 bg-cyan-400/10 px-8 py-4 text-xs font-black uppercase tracking-widest text-cyan-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#030712]"
        >
          <Mail size={19} />

          Get In Touch

          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>

        {/* SOCIAL MEDIA */}
        <div className="mt-16">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">
            Connect With Me
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="group flex h-14 w-14 items-center justify-center border border-white/10 bg-white/[0.02] text-slate-400 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  <Icon
                    size={22}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* FOOTER MESSAGE */}
        <div className="mt-20 border-t border-white/[0.07] pt-8">
          <p className="text-xs tracking-wide text-slate-500">
            Designed & Built by{" "}
            <span className="font-semibold text-cyan-400">
              Arun Kumar Manimaran
            </span>
          </p>

          <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-slate-600">
            Connect. Innovate. Secure. Build.
          </p>
        </div>

      </div>
    </section>
  );
}