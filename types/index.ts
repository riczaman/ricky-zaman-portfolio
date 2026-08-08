export interface NavItem {
  label: string;
  href: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  impact: string;
  achievements: string[];
  tech: string[];
  accent: "violet" | "blue" | "emerald" | "amber" | "rose";
}

export interface Project {
  id: string;
  title: string;
  category: string;
  impact: string;
  challenge: string;
  solution: string;
  tech: string[];
  gradient: string;
}

export type SkillCategory =
  | "Leadership"
  | "Architecture"
  | "AI"
  | "Cloud"
  | "Security"
  | "Development"
  | "DevOps"
  | "Data";

export interface Skill {
  name: string;
  category: SkillCategory;
  level: number;
}

export interface PhilosophyPillar {
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface TravelDestination {
  id: string;
  city: string;
  country: string;
  countryCode: string;
  blurb: string;
  image: string;
  accent: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "mail";
}
