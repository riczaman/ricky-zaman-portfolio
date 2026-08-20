import type {
  CaseStudy,
  Credential,
  Experience,
  NavItem,
  SkillGroup,
  SocialLink,
} from "@/types";

/*
  Everything here comes from Ricky_Zaman_Resume_v3. If a number is not in
  the resume it does not belong on the site: the site is the longer
  version of the resume, never a stronger one.
*/

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
];

export const experiences: Experience[] = [
  {
    id: "managing-engineer",
    role: "Managing Engineer (Engineering Manager)",
    company: "TD Bank Group",
    location: "Toronto, ON",
    period: "Dec 2025 - Present",
    summary:
      "Lead a team of 9 engineers across the bank's enterprise procurement platforms, and act as product owner for the roadmap they deliver.",
    achievements: [
      "Lead a team of 9 engineers across the bank's enterprise procurement platforms, covering hiring, performance, technical direction, and quarterly roadmap",
      "Serve as product owner for the bank's first Azure-based real-time procurement data pipeline, carrying it from problem framing and backlog through delivery and adoption",
      "Shipped a cloud-native intake platform on React and Azure in under 2 months, retiring a legacy low-code system that had become a support burden",
      "Launched conversational intake on Azure OpenAI (GPT-4) and Azure AI Search that walks requesters through a submission instead of leaving them to interpret a form",
      "Closed 70+ security and audit findings across the procurement portfolio with no production disruption, and set the vulnerability triage process the team runs today",
    ],
    tech: ["Azure OpenAI", "Azure AI Search", "React", "Azure Data Factory"],
  },
  {
    id: "senior-devsecops",
    role: "Senior DevSecOps Engineer",
    company: "TD Securities",
    location: "Toronto, ON",
    period: "Aug 2024 - Dec 2025",
    summary:
      "Owned the CI/CD backbone and the security reviews that strategic platforms had to clear before they could ship.",
    achievements: [
      "Designed the CI/CD automation that carries 300+ microservice deployments a month, replacing a release path that ran on manual steps and tribal knowledge",
      "Led security architecture reviews and risk assessments for 3 strategic banking platforms, including the firm's Generative AI Sandbox, and cleared each through OSFI and enterprise security requirements",
      "Owned the rebuild of TD Gigs, an internal talent marketplace, from Angular to React with a migration to GCP, resolving the governance findings that had stalled further investment",
    ],
    tech: ["Azure DevOps", "GCP", "React", "OSFI", "SAST/DAST"],
  },
  {
    id: "full-stack-solutions",
    role: "Full Stack Solutions Engineer",
    company: "TD Securities",
    location: "Toronto, ON",
    period: "Jul 2022 - Aug 2024",
    summary:
      "Automated the manual work out of enterprise security operations and moved the platform off legacy infrastructure.",
    achievements: [
      "Cut 8,600+ hours of annual manual effort by automating enterprise security processes that several teams had been running by hand",
      "Architected the move off legacy infrastructure to VMware Cloud (VMC2), delivering an active-active platform with high availability and disaster recovery 8 months ahead of schedule while the user base grew 50%",
      "Built 20+ Splunk dashboards now used by every payments application team, which moved the group from reacting to incidents to catching them early",
      "Delivered 5 unattended UiPath automations that took manual, error-prone steps out of daily operations",
    ],
    tech: ["VMware Cloud", "Splunk", "UiPath", "PowerShell"],
  },
  {
    id: "associate-developer",
    role: "Associate Software Developer",
    company: "TD",
    location: "Toronto, ON",
    period: "Jun 2020 - Jul 2022",
    summary:
      "Built customer and internal products across web and mobile under banking security and privacy requirements.",
    achievements: [
      "Built the Early Talent Portal in TD Gigs (Angular, Node.js) to match associates to rotations, replacing a document-driven process and cutting matching time 50% while improving placement accuracy 20%",
      "Engineered mobile payments applications in React and Android from design through testing and production release, under banking security and privacy requirements",
      "Ran daily Blue Prism deployments for high-stakes automated processes and reduced deployment-related incidents 30%",
    ],
    tech: ["Angular", "Node.js", "React", "Android", "Blue Prism"],
  },
  {
    id: "palomino",
    role: "Full Stack Developer",
    company: "Palomino Systems Inc.",
    location: "Toronto, ON",
    period: "Apr 2019 - Sep 2019",
    summary:
      "Delivered client web applications end to end, from requirements through production.",
    achievements: [
      "Delivered web applications end to end for 5 clients, from requirements through production, building custom features on Laravel",
      "Grew organic traffic 30% across client sites through SEO fixes and front-end performance work",
      "Reworked database schemas and Eloquent queries, then load tested hosting infrastructure so applications stayed responsive as traffic grew",
    ],
    tech: ["Laravel", "PHP", "MySQL", "SEO"],
  },
  {
    id: "treasury-board",
    role: "Software Developer and QA Analyst",
    company: "Ontario Treasury Board Secretariat",
    location: "Oshawa, ON",
    period: "Aug 2018 - Feb 2019",
    summary:
      "Built and tested government data-interchange systems, and introduced the QA practice around their releases.",
    achievements: [
      "Built and maintained components of a government Electronic Data Interchange application in .NET, covering design, development, and deployment of the features that moved data between systems",
      "Built an ASP.NET MVC application that tracked and reported file transmission errors, replacing manual error triage",
      "Introduced QA and release-testing practices that streamlined weekly CRM deployments, and ran defect logging and test-case distribution through SharePoint",
    ],
    tech: [".NET", "ASP.NET MVC", "SQL", "SharePoint"],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "genai-intake",
    title: "Conversational procurement intake",
    category: "Generative AI",
    problem:
      "Requesters had to interpret a long procurement form on their own. Submissions came in incomplete, and procurement staff spent their time chasing corrections instead of sourcing.",
    role: "Product owner and engineering manager. I framed the problem, owned the backlog, and led the team that built it.",
    solution:
      "Conversational intake on Azure OpenAI (GPT-4) and Azure AI Search that walks a requester through a submission and asks for what is missing, rather than leaving them to decode a form.",
    outcomes: [
      "In production in under 2 months",
      "Better submission quality and less rework for procurement staff",
    ],
    tech: ["Azure OpenAI (GPT-4)", "Azure AI Search", "RAG", "Azure"],
    image: "/images/projects/ai-platform.jpg",
    imageAlt: "Macro photograph of a circuit board",
  },
  {
    id: "procurement-data-platform",
    title: "Real-time procurement data platform",
    category: "Data platform",
    problem:
      "Procurement reporting was assembled by hand. By the time a number reached finance or sourcing it was already stale, so decisions were made against last month's picture.",
    role: "Product owner for the bank's first Azure-based real-time procurement data pipeline, from problem framing and backlog through delivery and adoption.",
    solution:
      "An Azure data pipeline that replaced manual legacy reporting with numbers finance and sourcing can act on the same day.",
    outcomes: [
      "First Azure-based real-time procurement data platform at the bank",
      "Replaced a manual legacy reporting process",
    ],
    tech: ["Azure Data Factory", "Azure SQL", "Azure", "Power BI"],
    image: "/images/projects/process-automation.jpg",
    imageAlt: "Analytics dashboard on a screen",
  },
  {
    id: "cloud-modernization",
    title: "Legacy to VMware Cloud migration",
    category: "Cloud modernization",
    problem:
      "The platform ran on legacy infrastructure that could not offer real high availability or disaster recovery, while its user base kept growing.",
    role: "Architected the migration and drove it through delivery.",
    solution:
      "A move to VMware Cloud (VMC2) as an active-active platform with high availability and disaster recovery built in.",
    outcomes: [
      "Delivered 8 months ahead of schedule",
      "Absorbed 50% user growth on the new platform",
    ],
    tech: ["VMware Cloud (VMC2)", "Active-active", "HA/DR"],
    image: "/images/projects/cloud-modernization.jpg",
    imageAlt: "Server racks in a data centre",
  },
  {
    id: "devsecops",
    title: "CI/CD and security automation",
    category: "DevSecOps",
    problem:
      "Releases depended on manual steps and tribal knowledge, and enterprise security processes were being run by hand across several teams.",
    role: "Designed the automation and led the security architecture reviews.",
    solution:
      "CI/CD automation that carries the deployment path end to end, plus automation of the enterprise security processes around it.",
    outcomes: [
      "300+ microservice deployments a month",
      "8,600+ hours of annual manual effort removed",
      "70+ security and audit findings closed with no production disruption",
    ],
    tech: ["Azure DevOps", "Jenkins", "Splunk", "SAST/DAST"],
    image: "/images/projects/devsecops.jpg",
    imageAlt: "Padlock resting on a backlit keyboard",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Product and delivery",
    items: [
      "Product ownership",
      "Discovery",
      "Roadmap planning",
      "Backlog management",
      "User stories and acceptance criteria",
      "Prioritization (RICE, MoSCoW)",
      "OKRs and KPI definition",
      "Agile/Scrum",
      "Kanban",
      "Stakeholder management",
      "Vendor management",
      "Jira",
      "Confluence",
      "Azure DevOps Boards",
    ],
  },
  {
    category: "AI and generative AI",
    items: [
      "Azure OpenAI (GPT-4)",
      "Azure AI Search",
      "Retrieval-augmented generation",
      "Embeddings and vector search",
      "Prompt engineering",
      "Conversational AI design",
      "AI governance and responsible AI",
      "GitHub Copilot",
    ],
  },
  {
    category: "Cloud and data",
    items: [
      "Azure (Data Factory, Functions, App Service, SQL, DevOps)",
      "GCP",
      "Terraform",
      "Docker",
      "Kubernetes",
      "VMware Cloud (VMC2)",
      "Azure SQL",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    category: "Engineering",
    items: [
      "Python",
      "C#/.NET",
      "TypeScript",
      "JavaScript",
      "React",
      "Angular",
      "Node.js",
      "SQL",
      "PowerShell",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    category: "DevSecOps and observability",
    items: [
      "GitHub Actions",
      "Jenkins",
      "TeamCity",
      "Nexus",
      "Splunk (ITSI)",
      "Grafana",
      "Prometheus",
      "OWASP",
      "SAST/DAST",
      "Vulnerability management",
      "Audit and OSFI remediation",
    ],
  },
];

export const certifications: Credential[] = [
  {
    label: "Microsoft Certified",
    detail: "Azure AI Fundamentals (AI-900), Azure Data Fundamentals (DP-900), Azure Fundamentals (AZ-900)",
  },
  {
    label: "Oracle Cloud Infrastructure",
    detail: "Generative AI Professional, AI Foundations Associate",
  },
];

export const education: Credential[] = [
  { label: "York University", detail: "Certificate in DevOps, 2025" },
  {
    label: "Seneca Polytechnic",
    detail: "Advanced Diploma, Computer Programming and Analysis, 2020",
  },
  {
    label: "University of Toronto",
    detail: "BSc, Medical Radiation Sciences, 2016",
  },
  {
    label: "York University",
    detail: "BSc (Honours), Biomedical Science, 2014",
  },
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/ricky-zaman", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/riczaman", icon: "github" },
  { label: "Email", href: "mailto:ricky.zaman@outlook.com", icon: "mail" },
];
