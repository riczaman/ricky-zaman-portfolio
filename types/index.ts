export interface NavItem {
  label: string;
  href: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  tech: string[];
}

/** Case-study shape: problem, ownership, what was built, what changed. */
export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  problem: string;
  role: string;
  solution: string;
  outcomes: string[];
  tech: string[];
  image: string;
  imageAlt: string;
}

export type SkillCategory =
  | "Product and delivery"
  | "AI and generative AI"
  | "Cloud and data"
  | "Engineering"
  | "DevSecOps and observability";

export interface SkillGroup {
  category: SkillCategory;
  items: string[];
}

export interface Credential {
  label: string;
  detail: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "mail";
}
