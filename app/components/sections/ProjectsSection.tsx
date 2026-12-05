
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
} from "lucide-react";

import { projects } from "../../data/projects";
import SectionHeading from "../ui/SectionHeading";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-y border-white/[0.07] bg-[#030712] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Projects & Development"
          description="A selection of technical projects focused on software development, cybersecurity, authentication, and practical problem-solving."
        />

        {/* PROJECT GRID */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.number}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-[#07101f] p-7 transition-all duration-300 hover:-translate-y-2 ${
                  project.featured
                    ? "border-emerald-400/30 hover:border-emerald-400/60"
                    : "border-white/10 hover:border-cyan-400/40"
                }`}
              >
                {/* TOP ACCENT */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] ${
                    project.featured
                      ? "bg-emerald-400"
                      : "bg-cyan-400/50"
                  }`}
                />

                {/* PROJECT HEADER */}
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`rounded-xl border border-white/10 bg-white/[0.04] p-3 ${project.accent}`}
                  >
                    <Icon size={25} />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-slate-600">
                    {project.number}
                  </span>
                </div>

                {/* CATEGORY */}
                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-400">
                  {project.category}
                </p>

                {/* TITLE */}
                <h3 className="mt-3 text-xl font-bold leading-snug text-white transition-colors group-hover:text-cyan-300">
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* SPECIAL FEATURE */}
                {project.specialFeature && (
                  <div className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">
                      {project.specialFeature.label}
                    </p>

                    <h4 className="mt-2 text-sm font-bold text-white">
                      {project.specialFeature.title}
                    </h4>

                    <p className="mt-2 text-xs leading-6 text-slate-400">
                      {project.specialFeature.description}
                    </p>
                  </div>
                )}

                {/* HIGHLIGHTS */}
                <div className="mt-6">
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    Key Highlights
                  </p>

                  <ul className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-6 text-slate-300"
                      >
                        <ArrowUpRight
                          size={14}
                          className="mt-1 shrink-0 text-cyan-400"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* TECHNOLOGIES */}
                <div className="mt-7">
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px] font-medium text-slate-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* FOOTER */}
                <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-5 mt-7">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest ${
                      project.featured
                        ? "text-emerald-400"
                        : "text-slate-500"
                    }`}
                  >
                    {project.status}
                  </span>

                  <FolderGit2
                    size={17}
                    className="text-slate-600 transition-colors group-hover:text-cyan-400"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-12 flex items-center justify-center gap-3 text-xs text-slate-500">
          <Code2 size={16} className="text-cyan-400" />
          Building, experimenting, and continuously improving.
        </div>
      </div>
    </section>
  );
}