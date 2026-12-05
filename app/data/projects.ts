
import type { LucideIcon } from "lucide-react";

import {
  Trophy,
  Database,
  Lock,
} from "lucide-react";

// ----------------------------------------------------
// PROJECT TYPES
// ----------------------------------------------------

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  status: string;
  icon: LucideIcon;
  accent: string;
  featured: boolean;
  specialFeature?: {
    label: string;
    title: string;
    description: string;
  };
};

// ----------------------------------------------------
// PROJECTS DATA
// ----------------------------------------------------

export const projects: Project[] = [
  {
    number: "01",
    title: "TOURNAMENT_CODEX – HACK FORGE",
    category: "UTM Hackathon Project",
    description:
      "A tournament management platform designed to bring competitive technology events together, supporting competition discovery, squad formation, team management, rankings and performance tracking.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Development",
    ],
    highlights: [
      "Event Discovery",
      "Squad Formation",
      "War Room – Team Communication",
      "Rankings & Performance Tracking",
      "Task and Team Management",
    ],
    status: "UTM Hackathon Project",
    icon: Trophy,
    accent: "text-amber-400",
    featured: false,
  },

  {
    number: "02",
    title: "Cattle Rearing System",
    category: "Final Year Project",
    description:
      "A web-based platform designed to modernise cattle trading and farm management through cattle records, inventory, food recommendations and transaction management.",
    technologies: [
      "PHP",
      "MySQL",
      "JavaScript",
      "Web Development",
      "Authentication",
    ],
    highlights: [
      "Cattle Management",
      "Inventory Management",
      "Food Recommendations",
      "Orders & Transactions",
    ],
    specialFeature: {
      label: "TLMM",
      title: "Mouse-Pattern Authentication",
      description:
        "An authentication mechanism based on mouse movement patterns. Users are given two attempts before phone-number-based recovery is offered.",
    },
    status: "Final Year Project",
    icon: Database,
    accent: "text-emerald-400",
    featured: true,
  },

  {
    number: "03",
    title: "SafeSpace",
    category: "Web Application",
    description:
      "A web-based safety and support platform designed to provide users with an accessible digital environment for seeking assistance and accessing relevant support resources.",
    technologies: [
      "Web Development",
      "JavaScript",
      "Database",
    ],
    highlights: [
      "User Support",
      "Safety Features",
      "Digital Assistance",
    ],
    status: "Academic Project",
    icon: Lock,
    accent: "text-cyan-400",
    featured: false,
  },
];