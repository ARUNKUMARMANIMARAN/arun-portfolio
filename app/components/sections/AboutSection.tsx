
import {
  Search,
  Shield,
  Server,
  Fingerprint,
  ArrowRight,
} from "lucide-react";

import SectionHeading from "../ui/SectionHeading";

// ----------------------------------------------------
// ABOUT SECTION
// ----------------------------------------------------

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 px-6 py-28 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

        {/* INTRODUCTION */}

        <div>
          <SectionHeading
            eyebrow="Who I Am"
            title="Understanding the Systems Behind Security."
            description="A technology enthusiast interested in the security, reliability and infrastructure behind modern digital systems."
          />

          <div className="space-y-5 text-sm leading-8 text-slate-400">
            <p>
              I'm Arun Kumar Manimaran, a Computer Science student
              specialising in Web Technology, with a strong interest
              in cybersecurity, digital forensics and server infrastructure.
            </p>

            <p>
              My journey includes academic projects, technology
              competitions, community initiatives and practical
              exposure to server environments through my experience
              with Aidan Technologies.
            </p>

            <p>
              I'm interested in understanding how systems work,
              identifying security weaknesses and learning how
              technology environments can be made more secure
              and reliable.
            </p>
          </div>

          <a
            href="#journey"
            className="mt-9 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-cyan-300 transition hover:gap-5"
          >
            Explore My Journey <ArrowRight size={15} />
          </a>
        </div>

        {/* AREAS OF INTEREST */}

        <div className="relative grid grid-cols-2 gap-4">

          <div className="border border-red-400/20 bg-red-400/[0.04] p-7">
            <Search size={28} className="text-red-400" />

            <p className="mt-8 text-lg font-black">
              Threat Analysis
            </p>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              Exploring vulnerabilities and security weaknesses.
            </p>
          </div>

          <div className="mt-12 border border-cyan-400/20 bg-cyan-400/[0.04] p-7">
            <Shield size={28} className="text-cyan-400" />

            <p className="mt-8 text-lg font-black">
              System Security
            </p>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              Understanding security practices and system protection.
            </p>
          </div>

          <div className="border border-emerald-400/20 bg-emerald-400/[0.04] p-7">
            <Server size={28} className="text-emerald-400" />

            <p className="mt-8 text-lg font-black">
              Infrastructure
            </p>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              Working with servers, networks and Linux environments.
            </p>
          </div>

          <div className="mt-12 border border-violet-400/20 bg-violet-400/[0.04] p-7">
            <Fingerprint size={28} className="text-violet-400" />

            <p className="mt-8 text-lg font-black">
              Digital Forensics
            </p>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              Exploring digital investigation and forensic concepts.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}