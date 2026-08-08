export const SITE_URL = "https://rickyzaman.com";

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/in/ricky-zaman",
  github: "https://github.com/riczaman",
  email: "ricky.zaman@outlook.com",
};

export const RESUME_PATH = "/resume/ricky-zaman-resume.pdf";

export const SECTION_IDS = [
  "hero",
  "about",
  "experience",
  "skills",
  "projects",
  "leadership",
  "travel",
  "architecture",
  "resume",
  "contact",
] as const;

export const EASING = {
  smooth: [0.22, 1, 0.36, 1] as const,
  snap: [0.16, 1, 0.3, 1] as const,
  spring: { type: "spring" as const, stiffness: 260, damping: 24 },
};
