
import { ArrowUpRight } from "lucide-react";

import SectionHeading from "../ui/SectionHeading";
import { journey } from "../../data/journey";

export default function ExperienceSection() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden border-y border-white/[0.07] bg-[#07101f] px-6 py-28 lg:px-10"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/[0.05] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        <SectionHeading
          eyebrow="PROFESSIONAL JOURNEY"
          title="Experience & Education"
          description="My journey through professional experience, technical operations, and academic development."
        />

        {/* TIMELINE */}
        <div className="relative mx-auto mt-16 max-w-4xl">

          {/* TIMELINE LINE */}
          <div className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-cyan-400/60 via-cyan-400/20 to-transparent sm:left-6" />

          <div className="space-y-10">

            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={`${item.organisation}-${index}`}
                  className="relative pl-14 sm:pl-16"
                >

                  {/* TIMELINE NODE */}
                  <div className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/40 bg-[#07101f] shadow-[0_0_20px_rgba(34,211,238,0.12)] sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 text-cyan-400" />
                  </div>

                  {/* EXPERIENCE CARD */}
                  <div className="group rounded-2xl border border-white/10 bg-[#030712]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 sm:p-8">

                    {/* HEADER */}
                    <div className="flex flex-wrap items-start justify-between gap-4">

                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                          {item.period}
                        </p>

                        <h3 className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
                          {item.role}
                        </h3>

                        <p className="mt-2 text-sm font-medium text-slate-300">
                          {item.organisation}
                        </p>
                      </div>

                      <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-3 py-1.5 text-xs font-medium text-cyan-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    {/* DESCRIPTION */}
                    <p className="mt-6 text-sm leading-8 text-slate-400">
                      {item.description}
                    </p>

                    {/* FOOTER */}
                    <div className="mt-7 flex items-center gap-2 border-t border-white/[0.07] pt-5 text-xs font-medium uppercase tracking-widest text-slate-500">
                      <ArrowUpRight
                        size={15}
                        className="text-cyan-400"
                      />
                      {item.period}
                    </div>

                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}