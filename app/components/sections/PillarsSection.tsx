
import {
  Search,
  Shield,
  Server,
} from "lucide-react";

import SectionHeading from "../ui/SectionHeading";

// ----------------------------------------------------
// THREE CYBERSECURITY PILLARS
// ----------------------------------------------------

const pillars = [
  {
    number: "01",
    title: "Offensive Security",
    subtitle: "IDENTIFY WEAKNESSES",
    description:
      "Exploring ethical hacking, vulnerability assessment, penetration testing concepts and security testing tools.",
    icon: Search,
    color: "text-red-400",
    border: "hover:border-red-400/50",
  },
  {
    number: "02",
    title: "Defensive Security",
    subtitle: "STRENGTHEN SYSTEMS",
    description:
      "Developing knowledge of digital forensics, security analysis, system protection and defensive security practices.",
    icon: Shield,
    color: "text-cyan-400",
    border: "hover:border-cyan-400/50",
  },
  {
    number: "03",
    title: "Infrastructure Security",
    subtitle: "SECURE THE FOUNDATION",
    description:
      "Working with server environments, Linux, networking, databases and infrastructure operations.",
    icon: Server,
    color: "text-emerald-400",
    border: "hover:border-emerald-400/50",
  },
];

// ----------------------------------------------------
// PILLARS SECTION
// ----------------------------------------------------

export default function PillarsSection() {
  return (
    <section className="relative z-10 border-y border-white/[0.07] bg-[#07101f] px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Security Philosophy"
          title="Three Pillars. One Mission."
          description="My professional interests are built around understanding threats, strengthening systems and securing the infrastructure that supports our digital world."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.number}
                className={`group border border-white/10 bg-white/[0.025] p-8 transition duration-300 hover:-translate-y-2 ${pillar.border}`}
              >
                <div className="flex items-center justify-between">
                  <Icon
                    size={32}
                    className={`${pillar.color} transition group-hover:scale-110`}
                  />

                  <span className="text-xs font-bold tracking-widest text-slate-600">
                    {pillar.number}
                  </span>
                </div>

                <p className="mt-8 text-[9px] font-bold uppercase tracking-[0.25em] text-slate-500">
                  {pillar.subtitle}
                </p>

                <h3 className="mt-3 text-xl font-black">
                  {pillar.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {pillar.description}
                </p>

                <div className="mt-8 h-[2px] w-10 bg-cyan-400 transition-all group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}