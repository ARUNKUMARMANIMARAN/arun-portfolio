
import { Flag, Medal, Trophy } from "lucide-react";

export const achievements = [
  {
    year: "2026",
    title: "PPKOMP 2026",
    award: "Gold Medal",
    category: "Individual Achievement",
    description:
      "Awarded a Gold Medal at PPKOMP 2026.",
    icon: Trophy,
    accent: "text-yellow-400",
  },
  {
    year: "2025",
    title: "PPKOMP 2025",
    award: "Bronze Medal",
    category: "Individual Achievement",
    description:
      "Awarded a Bronze Medal at PPKOMP 2025.",
    icon: Medal,
    accent: "text-amber-500",
  },
  {
    year: "",
    title: "3108 CTF",
    award: "Participant",
    category: "Competition Participation",
    description:
      "Participated in the 3108 Capture The Flag (CTF) competition.",
    icon: Flag,
    accent: "text-cyan-400",
  },
];