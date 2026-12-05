
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { socialLinks } from "../../data/socials";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#030712] px-6 pb-24 pt-32 lg:px-10"
    >
      {/* HYDRA BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10">

        <Image
          src="/images/hydra-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85 mix-blend-screen"
        />

        {/* LEFT-SIDE TEXT READABILITY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/65 via-45% to-transparent" />

        {/* SUBTLE TOP AND BOTTOM SHADING */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/35 via-transparent via-30% to-[#030712]/50" />

        {/* HYDRA ILLUMINATION */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(0,190,255,0.25),transparent_60%)]" />

        {/* CYBER GRID */}
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:60px_60px]" />

      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">

        {/* LEFT: INTRODUCTION */}
        <div className="relative">

          {/* STATUS LABEL */}
          <div className="mb-8 inline-flex items-center gap-3 border border-cyan-400/30 bg-[#071426]/70 px-4 py-3 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-cyan-300">
              Exploring. Building. Securing.
            </span>
          </div>

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
            Hello, I'm
          </p>

          {/* MAIN HEADING */}
          <h1 className="text-6xl font-black leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl xl:text-9xl">
            <span className="block text-white">ARUN</span>

            <span className="mt-3 block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-500 bg-clip-text text-transparent">
              KUMAR.
            </span>
          </h1>

          <div className="my-9 h-[2px] w-28 bg-gradient-to-r from-cyan-400 to-transparent" />

          {/* PROFESSIONAL POSITIONING */}
          <h2 className="max-w-xl text-xl font-bold leading-snug text-white sm:text-2xl">
            Computer Science | Cybersecurity | Server Infrastructure
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
            I'm Arun Kumar Manimaran, a Computer Science student
            specialising in Web Technology, with interests in
            cybersecurity, digital forensics, software development
            and server infrastructure.

            <br />
            <br />

            I enjoy exploring how technology works, building practical
            solutions and continuously developing my technical skills
            through projects, competitions and hands-on experience.
          </p>

          {/* EXPERTISE TAGS */}
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "Cybersecurity",
              "Digital Forensics",
              "Server Infrastructure",
              "Web Development",
              "Networking",
            ].map((item) => (
              <span
                key={item}
                className="border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                {item}
              </span>
            ))}
          </div>

          {/* PRIMARY ACTIONS */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-3 bg-cyan-400 px-7 py-4 text-xs font-black uppercase tracking-widest text-[#030712] transition duration-300 hover:bg-white"
            >
              Explore My Projects

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 border border-cyan-400/40 bg-[#071426]/50 px-7 py-4 text-xs font-bold uppercase tracking-widest text-cyan-300 backdrop-blur-md transition duration-300 hover:border-cyan-300 hover:bg-cyan-400 hover:text-[#030712]"
            >
              Get In Touch

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-12 flex items-center gap-7">
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate-500">
              Connect
            </span>

            <div className="h-px w-10 bg-white/15" />

            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-slate-400 transition duration-300 hover:-translate-y-1 hover:text-cyan-300"
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>

        {/* RIGHT: PROFILE */}
        <div className="relative mx-auto w-full max-w-[390px] lg:ml-auto">

          {/* DECORATIVE FRAMES */}
          <div className="absolute -inset-5 border border-cyan-400/25" />
          <div className="absolute -inset-2 border border-blue-500/20" />

          {/* PROFILE IMAGE */}
          <div className="relative aspect-[4/5] overflow-hidden border border-cyan-400/40 bg-[#071426] shadow-[0_0_70px_rgba(0,160,255,0.16)]">
            <Image
              src="/images/arun-profile.png"
              alt="Portrait of Arun Kumar Manimaran"
              fill
              priority
              sizes="(max-width: 768px) 85vw, 390px"
              className="object-cover object-center transition duration-700 hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />

            {/* PORTFOLIO LABEL */}
            <div className="absolute right-4 top-4 border border-cyan-400/40 bg-[#030712]/80 px-4 py-3 backdrop-blur-md">
              <span className="text-[9px] font-bold uppercase tracking-widest text-cyan-300">
                Portfolio / 2026
              </span>
            </div>

            {/* IMAGE CAPTION */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="mb-3 flex items-center gap-2">
                <ShieldCheck size={15} className="text-cyan-300" />

                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-300">
                  Security & Infrastructure
                </p>
              </div>

              <p className="text-2xl font-black text-white">
                Think. Analyse. Secure.
              </p>

              <p className="mt-2 text-xs text-slate-400">
                Building knowledge. Creating impact.
              </p>
            </div>
          </div>

          {/* FLOATING FOCUS CARD */}
          <div className="absolute -bottom-9 -left-8 hidden border border-cyan-400/25 bg-[#071426]/95 p-5 shadow-xl backdrop-blur-xl sm:block">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Core Interest
            </p>

            <p className="mt-2 text-sm font-bold text-cyan-300">
              Technology & Security
            </p>
          </div>

          {/* FLOATING IDENTITY ICON */}
          <div className="absolute -right-5 -top-5 hidden h-14 w-14 items-center justify-center border border-cyan-400/30 bg-[#071426] text-cyan-300 shadow-lg sm:flex">
            <ShieldCheck size={25} />
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <Link
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-slate-500 transition hover:text-cyan-300 md:flex"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.3em]">
          Scroll to explore
        </span>

        <ArrowDown size={17} className="animate-bounce" />
      </Link>
    </section>
  );
}