import {
  LayoutDashboard,
  Briefcase,
  Users,
  Sparkles,
  User,
  FileText,
  BrainCircuit,
  BadgeCheck,
} from "lucide-react";

import { Role } from "../types/auth";

export const navigation = {
  [Role.ADMIN]: [
    {
      label: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Recruiter",
      path: "/admin/recruiters",
      icon: Briefcase,
    },
    {
      label: "Candidates",
      path: "/admin/candidates",
      icon: Users,
    },
    {
      label: "Profile",
      icon: User,
      path: "/admin/profile",
    },
    {
      label: "Skills",
      path: "/admin/skills",
      icon: BadgeCheck,
    },
  ],

  [Role.RECRUITER]: [
    {
      label: "Dashboard",
      path: "/recruiter",
      icon: LayoutDashboard,
    },
    {
      label: "Jobs",
      path: "/recruiter/jobs",
      icon: Briefcase,
    },
    {
      label: "Profile",
      icon: User,
      path: "/recruiter/profile",
    },
    {
      label: "Matched Candidates",
      path: "/recruiter/matches",
      icon: Sparkles,
    },
  ],

  [Role.CANDIDATE]: [
    {
      label: "Dashboard",
      path: "/candidate",
      icon: LayoutDashboard,
    },
    {
      label: "Profile",
      path: "/candidate/profile",
      icon: Users,
    },
    {
      label: "Resume",
      path: "/candidate/resume",
      icon: FileText,
    },
    {
      label: "Skills",
      path: "/candidate/skills",
      icon: BrainCircuit,
    },
  ],
};
