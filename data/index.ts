import type {
  Experience,
  NavItem,
  PhilosophyPillar,
  Project,
  Skill,
  SocialLink,
  Stat,
  TravelDestination,
} from "@/types";

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Travel", href: "#travel" },
];

export const heroStats: Stat[] = [
  { value: "7+", label: "Years in tech" },
  { value: "$2M+", label: "Annual savings driven" },
  { value: "3×", label: "Deployment velocity" },
  { value: "12+", label: "Engineers led" },
];

export const experiences: Experience[] = [
  {
    id: "engineering-manager",
    role: "Engineering Manager",
    company: "TD Bank",
    period: "Dec 2025 - Present",
    summary:
      "Lead 3 squads of 12+ engineers building the bank's AI automation and cloud platform strategy.",
    impact: "$2M+ in annual savings · 3× deployment velocity · 100% retention",
    achievements: [
      "Built and scaled a Generative AI automation platform now used across 6 business lines",
      "Grew 6 engineers into senior-level contributors with zero regretted attrition",
      "Cut release cycle time by two-thirds through CI/CD and platform investments",
      "Received multiple Legendary Awards for cross-org impact and delivery",
    ],
    tech: ["GenAI", "Kubernetes", "Azure", "Terraform", "React", "Python"],
    accent: "violet",
  },
  {
    id: "devsecops-engineer",
    role: "DevSecOps Engineer",
    company: "TD Bank",
    period: "Aug 2024 - Dec 2025",
    summary:
      "Owned security and reliability for the bank's CI/CD backbone across 50+ pipelines.",
    impact: "70% faster MTTD · 25 services containerized · zero-trust rollout",
    achievements: [
      "Designed and hardened 50+ CI/CD pipelines under a zero-trust security model",
      "Containerized 25 legacy services and migrated them onto Kubernetes",
      "Improved mean time to detect security incidents by 70%",
      "Partnered with compliance to pass every regulatory audit with zero findings",
    ],
    tech: ["Kubernetes", "Azure DevOps", "Terraform", "Splunk", "SonarQube"],
    accent: "emerald",
  },
  {
    id: "infrastructure-analyst",
    role: "Associate Engineer II",
    company: "TD Bank",
    period: "Jul 2022 - Aug 2024",
    summary:
      "Architected multi-region Azure infrastructure supporting critical banking workloads.",
    impact: "$800K saved · 15+ successful migrations",
    achievements: [
      "Led 15+ infrastructure migrations to a multi-region Azure footprint",
      "Identified and eliminated redundant infrastructure spend, saving $800K annually",
      "Built the foundation for the platform team's future automation work",
    ],
    tech: ["Azure", "PowerShell", "ARM Templates", "Networking"],
    accent: "blue",
  },
  {
    id: "fullstack-developer",
    role: "Associate Developer",
    company: "TD Bank",
    period: "Jun 2020 - Jul 2022",
    summary:
      "Shipped customer-facing banking features, promoted in 18 months, the fastest track on record.",
    impact: "5,000+ daily active users · fastest promotion on record",
    achievements: [
      "Built and shipped features for a digital banking platform used by 5,000+ daily users",
      "Promoted from Developer to Associate in 18 months, the fastest path on the team",
      "Worked across React, Angular, and Java services in a regulated environment",
    ],
    tech: ["React", "Angular", "Java", "SQL Server"],
    accent: "amber",
  },
  {
    id: "palomino-fullstack",
    role: "Full Stack Developer",
    company: "Palomino Systems Inc.",
    period: "Apr 2019 - Sep 2019",
    summary:
      "Delivered end-to-end web applications for five clients, from requirements through production deployment.",
    impact: "5 client launches · +30% organic traffic",
    achievements: [
      "Shipped five client web applications from requirements through production deployment",
      "Increased organic traffic by 30% through SEO work and front-end performance tuning",
      "Ran load testing and scaled hosting infrastructure to keep applications responsive under growth",
    ],
    tech: ["JavaScript", "Node.js", "SEO", "Performance"],
    accent: "emerald",
  },
  {
    id: "otbs-web-developer",
    role: "Web Developer",
    company: "Ontario Treasury Board Secretariat",
    period: "Aug 2018 - Jan 2019",
    summary:
      "Built an ASP.NET MVC application to track and report file transmission errors across government systems.",
    impact: "Streamlined weekly CRM releases",
    achievements: [
      "Built an ASP.NET MVC application to track and report file transmission errors across government systems",
      "Led release testing and introduced QA practices that streamlined weekly CRM deployments",
    ],
    tech: ["ASP.NET MVC", "C#", "SQL"],
    accent: "blue",
  },
  {
    id: "healthcare-professional",
    role: "Healthcare Professional",
    company: "Princess Margaret Cancer Centre",
    period: "Apr 2015 - Nov 2016",
    summary:
      "Delivered radiation therapy and pharmacy care where precision and zero-defect work are non-negotiable.",
    impact: "Zero-defect foundation carried into every engineering role since",
    achievements: [
      "Delivered precision radiation therapy treatment plans for cancer patients",
      "Practiced pharmacy operations requiring exact, error-free execution under pressure",
      "Built the human-centered, zero-defect mindset that now shapes how I lead engineering teams",
    ],
    tech: ["Patient Care", "Precision Operations", "Regulatory Compliance"],
    accent: "rose",
  },
];

export const projects: Project[] = [
  {
    id: "enterprise-ai-platform",
    title: "Enterprise AI Automation Platform",
    category: "AI / Platform Engineering",
    impact: "10,000+ staff hours saved annually",
    challenge:
      "Manual, repetitive operations work across business lines was consuming thousands of staff hours and slowing the bank's ability to respond to regulatory and market changes.",
    solution:
      "I designed the platform and led the team that built it: a Generative AI automation layer combining LLMs with UiPath and Alteryx, giving non-technical teams a self-service way to automate document-heavy workflows.",
    tech: ["GenAI", "UiPath", "Alteryx", "Azure OpenAI", "Python"],
    gradient: "from-violet-500 to-indigo-500",
  },
  {
    id: "cloud-modernization",
    title: "Cloud Modernization at Scale",
    category: "Cloud Architecture",
    impact: "$2M+ saved · 3× deployment velocity",
    challenge:
      "Legacy on-prem infrastructure across 40+ services was expensive to run and slow to ship, creating risk for a regulated banking environment.",
    solution:
      "I led the migration of 40+ services to a modern Azure cloud footprint with infrastructure-as-code, cutting run costs and tripling how fast teams could ship safely.",
    tech: ["Azure", "Kubernetes", "Terraform", "GitHub Actions"],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: "devsecops-transformation",
    title: "DevSecOps Transformation",
    category: "Security / Platform",
    impact: "70% faster MTTD · 100% compliance",
    challenge:
      "A 200-person engineering org needed security built into the pipeline, not bolted on after the fact, without slowing delivery.",
    solution:
      "I designed and rolled out a zero-trust DevSecOps model across the organization, embedding automated security scanning and policy checks directly into CI/CD.",
    tech: ["Zero Trust", "SonarQube", "Splunk", "Azure DevOps"],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "digital-banking-platform",
    title: "Digital Banking Platform",
    category: "Full Stack Engineering",
    impact: "Millions of users · 99.99% uptime",
    challenge:
      "The bank needed a digital banking experience that was accessible, reliable, and able to scale to millions of users without compromising on compliance.",
    solution:
      "I built and operated core features of the platform to WCAG 2.1 AA accessibility standards, sustaining 99.99% uptime in production.",
    tech: ["React", "Angular", "Java", "WCAG 2.1 AA"],
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: "intelligent-process-automation",
    title: "Intelligent Process Automation",
    category: "Automation",
    impact: "50+ workflows · 8,000 hours saved per year",
    challenge:
      "Operations teams were spending thousands of hours per year on document processing and data reconciliation tasks that followed predictable rules.",
    solution:
      "I built 50+ automated workflows using UiPath and Alteryx, freeing operations staff to focus on judgment-based work instead of repetitive processing.",
    tech: ["UiPath", "Alteryx", "RPA", "SQL"],
    gradient: "from-pink-500 to-rose-500",
  },
];

export const skills: Skill[] = [
  { name: "Engineering Leadership", category: "Leadership", level: 95 },
  { name: "Cross-functional Influence", category: "Leadership", level: 92 },
  { name: "Mentorship & Coaching", category: "Leadership", level: 93 },
  { name: "Stakeholder Communication", category: "Leadership", level: 90 },

  { name: "Cloud Architecture", category: "Architecture", level: 92 },
  { name: "Microservices Design", category: "Architecture", level: 88 },
  { name: "System Design", category: "Architecture", level: 90 },
  { name: "Platform Strategy", category: "Architecture", level: 89 },

  { name: "Generative AI / LLMs", category: "AI", level: 88 },
  { name: "Azure OpenAI", category: "AI", level: 86 },
  { name: "AI Platform Design", category: "AI", level: 87 },
  { name: "Prompt Engineering", category: "AI", level: 85 },

  { name: "Microsoft Azure", category: "Cloud", level: 93 },
  { name: "Kubernetes", category: "Cloud", level: 90 },
  { name: "Terraform", category: "Cloud", level: 88 },
  { name: "Multi-region Architecture", category: "Cloud", level: 87 },

  { name: "Zero Trust Security", category: "Security", level: 89 },
  { name: "DevSecOps", category: "Security", level: 91 },
  { name: "Compliance & Audit", category: "Security", level: 88 },
  { name: "Vulnerability Management", category: "Security", level: 85 },

  { name: "React / Next.js", category: "Development", level: 90 },
  { name: "TypeScript", category: "Development", level: 88 },
  { name: "Java", category: "Development", level: 84 },
  { name: "Python", category: "Development", level: 86 },

  { name: "CI/CD Pipelines", category: "DevOps", level: 92 },
  { name: "GitHub Actions", category: "DevOps", level: 89 },
  { name: "Observability", category: "DevOps", level: 87 },
  { name: "Infrastructure as Code", category: "DevOps", level: 90 },

  { name: "SQL & Data Modeling", category: "Data", level: 85 },
  { name: "Alteryx", category: "Data", level: 83 },
  { name: "Data Pipelines", category: "Data", level: 84 },
  { name: "Analytics & Reporting", category: "Data", level: 82 },
];

export const philosophyPillars: PhilosophyPillar[] = [
  {
    title: "People First Always",
    description:
      "Engineers do their best work when they feel safe, trusted, and challenged. Retention and growth follow.",
    icon: "Users",
  },
  {
    title: "Delivery with Craft",
    description:
      "Speed without quality is debt. I push teams to ship fast and ship right.",
    icon: "Gauge",
  },
  {
    title: "Architecture as Strategy",
    description:
      "Technical decisions are business decisions. I design systems that scale with the company's ambition.",
    icon: "Network",
  },
  {
    title: "Security by Design",
    description:
      "Security is a first-class requirement, not a phase. It's built into every pipeline from day one.",
    icon: "ShieldCheck",
  },
  {
    title: "AI-Augmented Engineering",
    description:
      "AI is a force multiplier for teams, not a replacement for judgment. I build platforms that prove it.",
    icon: "Sparkles",
  },
  {
    title: "Metrics-Driven Leadership",
    description:
      "If it isn't measured, it isn't managed. I lead with data and translate it into business outcomes.",
    icon: "LineChart",
  },
];

export const targetRoles: string[] = [
  "Senior Engineering Manager",
  "Director of Engineering",
  "Head of Engineering",
  "Principal Engineer",
  "Staff Engineer",
  "AI Engineering Leader",
  "VP Engineering (future)",
];

export const targetCompanies: string[] = [
  "Google",
  "OpenAI",
  "NVIDIA",
  "Microsoft",
  "Meta",
  "Shopify",
  "Stripe",
  "Databricks",
  "Snowflake",
  "Amazon",
  "Atlassian",
  "Confluent",
  "Cloudflare",
];

export const techMarqueeItems: string[] = [
  "Azure",
  "Kubernetes",
  "Terraform",
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "GenAI / LLMs",
  "GitHub Actions",
  "Zero Trust",
  "UiPath",
  "Alteryx",
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/ricky-zaman", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/ricky-zaman", icon: "github" },
  { label: "Email", href: "mailto:ricky.zaman@outlook.com", icon: "mail" },
];

export const travelDestinations: TravelDestination[] = [
  {
    id: "hong-kong",
    city: "Hong Kong",
    country: "Hong Kong",
    countryCode: "HK",
    blurb: "Skyline, ferries, and the densest views on earth.",
    image: "/images/travel/hong-kong.jpg",
    accent: "from-rose-500/40 to-amber-400/30",
  },
  {
    id: "china",
    city: "Beijing",
    country: "China",
    countryCode: "CN",
    blurb: "The Great Wall and a few thousand years of history.",
    image: "/images/travel/china.jpg",
    accent: "from-red-500/40 to-amber-400/30",
  },
  {
    id: "japan",
    city: "Tokyo",
    country: "Japan",
    countryCode: "JP",
    blurb: "Neon nights and temples in the same afternoon.",
    image: "/images/travel/japan.jpg",
    accent: "from-pink-500/40 to-violet-400/30",
  },
  {
    id: "south-korea",
    city: "Seoul",
    country: "South Korea",
    countryCode: "KR",
    blurb: "Palaces by day, Han River by night.",
    image: "/images/travel/south-korea.jpg",
    accent: "from-sky-500/40 to-indigo-400/30",
  },
  {
    id: "bangladesh",
    city: "Dhaka",
    country: "Bangladesh",
    countryCode: "BD",
    blurb: "Where my family's story starts.",
    image: "/images/travel/bangladesh.jpg",
    accent: "from-emerald-500/40 to-green-400/30",
  },
  {
    id: "new-zealand",
    city: "Queenstown",
    country: "New Zealand",
    countryCode: "NZ",
    blurb: "Fjords, mountains, and zero straight lines.",
    image: "/images/travel/new-zealand.jpg",
    accent: "from-teal-500/40 to-emerald-400/30",
  },
  {
    id: "australia",
    city: "Sydney",
    country: "Australia",
    countryCode: "AU",
    blurb: "Harbour views and an Opera House skyline.",
    image: "/images/travel/australia.jpg",
    accent: "from-blue-500/40 to-cyan-400/30",
  },
  {
    id: "las-vegas",
    city: "Las Vegas",
    country: "United States",
    countryCode: "US",
    blurb: "The strip lit up like a circuit board.",
    image: "/images/travel/las-vegas.jpg",
    accent: "from-fuchsia-500/40 to-purple-400/30",
  },
  {
    id: "new-york",
    city: "New York City",
    country: "United States",
    countryCode: "US",
    blurb: "The skyline that taught me to think bigger.",
    image: "/images/travel/new-york.jpg",
    accent: "from-indigo-500/40 to-blue-400/30",
  },
];
