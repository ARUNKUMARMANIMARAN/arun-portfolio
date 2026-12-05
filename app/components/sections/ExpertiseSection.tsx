
import SectionHeading from "../ui/SectionHeading";
import { skills } from "../../data/expertise";

export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="relative z-10 overflow-hidden border-y border-white/[0.07] bg-[#07101f] px-6 py-28 lg:px-10"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/[0.05] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <SectionHeading
          eyebrow="TECHNICAL ARSENAL"
          title="Security Knowledge & Skills."
          description="Technical areas and tools explored through academic work, practical experience, certifications and independent learning."
        />

        {/* EXPERTISE GRID */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <article
                key={skill.category}
                className="group relative overflow-hidden border border-white/10 bg-[#030712]/70 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 sm:p-8"
              >

                {/* TOP ACCENT */}
                <div className="absolute left-0 top-0 h-[2px] w-0 bg-cyan-400 transition-all duration-500 group-hover:w-full" />

                {/* CARD HEADER */}
                <div className="flex items-start justify-between">

                  <div className="flex h-14 w-14 items-center justify-center border border-white/10 bg-white/[0.035] transition-all duration-300 group-hover:border-cyan-400/30 group-hover:bg-cyan-400/[0.07]">
                    <Icon
                      size={25}
                      className={`${skill.accent} transition-transform duration-300 group-hover:scale-110`}
                    />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-slate-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                {/* CATEGORY */}
                <h3 className="mt-7 text-lg font-black leading-snug text-white transition-colors group-hover:text-cyan-300">
                  {skill.category}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-3 min-h-10 text-xs leading-6 text-slate-500">
                  {skill.description}
                </p>

                {/* SKILL TAGS */}
                <div className="mt-7 flex flex-wrap gap-2">

                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="border border-white/10 bg-white/[0.035] px-3 py-2 text-[10px] font-semibold text-slate-400 transition-all duration-200 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] hover:text-cyan-300"
                    >
                      {item}
                    </span>
                  ))}

                </div>

                {/* BOTTOM ACCENT */}
                <div className="mt-8 flex items-center gap-2 border-t border-white/[0.07] pt-5">
                  <span className={`h-1.5 w-1.5 rounded-full ${skill.accent.replace("text-", "bg-")}`} />

                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-600">
                    Technical Expertise
                  </span>
                </div>

              </article>
            );
          })}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-12 border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h3 className="text-sm font-bold text-white">
                Continuous Learning & Development
              </h3>

              <p className="mt-2 max-w-2xl text-xs leading-6 text-slate-500">
                Continuously exploring cybersecurity, server infrastructure,
                digital forensics and software technologies through
                hands-on practice and technical development.
              </p>
            </div>

            <span className="shrink-0 text-xs font-bold uppercase tracking-widest text-cyan-400">
              Learn. Explore. Build.
            </span>

          </div>
        </div>

      </div>
    </section>
  );
}