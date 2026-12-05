
import {
  ArrowUpRight,
  Award,
  Shield,
  Target,
} from "lucide-react";

import SectionHeading from "../ui/SectionHeading";
import { leadership } from "../../data/leadership";
import { achievements } from "../../data/achievements";

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="LEADERSHIP & RECOGNITION"
          title="Leadership & Achievements"
          description="Building communities, developing technical expertise, and participating in competitive technology challenges."
        />

        {/* Leadership */}
        <div className="mt-14 space-y-6">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-cyan-400" />
            <h3 className="text-xl font-semibold text-white">
              Leadership Experience
            </h3>
          </div>

          {leadership.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-slate-950/70 p-7 transition-all duration-300 hover:border-cyan-400/50 sm:p-9"
              >
                <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-cyan-500/5 blur-3xl" />

                <div className="relative">
                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3">
                        <Icon className="h-7 w-7 text-cyan-400" />
                      </div>

                      <div>
                        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                          {item.role}
                        </p>

                        <h4 className="text-2xl font-bold text-white sm:text-3xl">
                          {item.title}
                        </h4>

                        <p className="mt-1 text-sm text-slate-400">
                          Universiti Tun Hussein Onn Malaysia
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full border border-cyan-500/20 px-4 py-1.5 text-xs font-medium text-cyan-300">
                      {item.number}
                    </span>
                  </div>

                  <p className="mt-7 max-w-3xl leading-8 text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {item.focus.map((focus) => (
                      <span
                        key={focus}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Individual Achievements */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-3">
            <Award className="h-5 w-5 text-yellow-400" />
            <h3 className="text-xl font-semibold text-white">
              Individual Achievements
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {achievements
              .filter(
                (item) =>
                  item.category === "Individual Achievement"
              )
              .map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="group rounded-2xl border border-white/10 bg-slate-950/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/30"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-3">
                        <Icon
                          className={`h-7 w-7 ${item.accent}`}
                        />
                      </div>

                      <span className="text-sm font-medium text-slate-500">
                        {item.year}
                      </span>
                    </div>

                    <h4 className="mt-6 text-xl font-bold text-white">
                      {item.title}
                    </h4>

                    <p
                      className={`mt-2 text-lg font-semibold ${item.accent}`}
                    >
                      {item.award}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-widest text-slate-500">
                      <Target className="h-4 w-4" />
                      Individual Recognition
                    </div>
                  </article>
                );
              })}
          </div>
        </div>

        {/* Competition Participation */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-3">
            <Target className="h-5 w-5 text-cyan-400" />
            <h3 className="text-xl font-semibold text-white">
              Competition Participation
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {achievements
              .filter(
                (item) =>
                  item.category === "Competition Participation"
              )
              .map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-cyan-500/20 bg-slate-950/70 p-7 transition-all duration-300 hover:border-cyan-400/40"
                  >
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3">
                        <Icon
                          className={`h-6 w-6 ${item.accent}`}
                        />
                      </div>

                      <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                        {item.award}
                      </span>
                    </div>

                    <h4 className="mt-6 text-xl font-bold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </article>
                );
              })}
          </div>
        </div>

        {/* Closing */}
        <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-8 text-sm text-slate-400">
          <ArrowUpRight className="h-5 w-5 text-cyan-400" />
          Driven by continuous learning, collaboration,
          and technical challenges.
        </div>
      </div>
    </section>
  );
}