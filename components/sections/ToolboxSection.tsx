import Image from "next/image";
import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import SpotlightGroup from "@/components/gsap/SpotlightGroup";

interface Tool {
  name: string;
  icon?: string; // file in /public/icons/tech
  mono?: boolean; // icon SVG is ink-on-transparent; needs darkening in light theme
  note: string; // tooltip
}

interface ToolGroup {
  category: string;
  tools: Tool[];
}

const groups: ToolGroup[] = [
  {
    category: "Languages",
    tools: [
      { name: "TypeScript", icon: "typescript", note: "Primary language for platform and frontend work" },
      { name: "Python", icon: "python", note: "Automation, data pipelines, and AI services" },
      { name: "Java", icon: "openjdk", note: "Core banking services and APIs" },
      { name: "PowerShell", icon: "powershell", note: "Azure automation and infrastructure scripting" },
    ],
  },
  {
    category: "Frontend",
    tools: [
      { name: "React", icon: "react", note: "Digital banking platform used by 5,000+ daily users" },
      { name: "Next.js", icon: "nextdotjs", mono: true, note: "Modern app framework of choice" },
      { name: "Angular", icon: "angular", note: "Enterprise banking frontends" },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    tools: [
      { name: "Azure", icon: "azure", note: "Multi-region architecture, $2M+ in savings" },
      { name: "Kubernetes", icon: "kubernetes", note: "25 legacy services containerized and migrated" },
      { name: "Docker", icon: "docker", note: "Container-first delivery across 50+ pipelines" },
      { name: "Terraform", icon: "terraform", note: "Infrastructure as code for every environment" },
      { name: "Helm", icon: "helm", mono: true, note: "Release packaging for Kubernetes workloads" },
      { name: "Linux", icon: "linux", note: "Daily driver for platform operations" },
    ],
  },
  {
    category: "DevOps & CI/CD",
    tools: [
      { name: "GitHub Actions", icon: "githubactions", note: "Pipeline automation and release gates" },
      { name: "Azure DevOps", icon: "azuredevops", note: "50+ zero-trust CI/CD pipelines" },
      { name: "GitHub", icon: "github", mono: true, note: "Source of truth for every team I lead" },
      { name: "Git", icon: "git", note: "Trunk-based development advocate" },
    ],
  },
  {
    category: "AI & Automation",
    tools: [
      { name: "Azure OpenAI", icon: "openai", mono: true, note: "GenAI platform now used across 6 business lines" },
      { name: "UiPath", icon: "uipath", note: "50+ automated workflows, 8,000 hours saved yearly" },
      { name: "Alteryx", note: "Self-service data workflows for operations teams" },
    ],
  },
  {
    category: "Security & Observability",
    tools: [
      { name: "SonarQube", icon: "sonarqube", note: "Quality and security gates in every pipeline" },
      { name: "Splunk", icon: "splunk", mono: true, note: "70% faster mean time to detect incidents" },
    ],
  },
  {
    category: "Data & Workspace",
    tools: [
      { name: "SQL Server", icon: "sqlserver", note: "Regulated banking data workloads" },
      { name: "VS Code", icon: "vscode", note: "Where the code still gets written" },
      { name: "Jira", icon: "jira", note: "Delivery tracking across 3 squads" },
      { name: "Confluence", icon: "confluence", mono: true, note: "Playbooks, runbooks, and architecture docs" },
      { name: "Figma", icon: "figma", note: "Design reviews with product partners" },
    ],
  },
];

function ToolTile({ tool, index }: { tool: Tool; index: number }) {
  return (
    <div
      className="card card-lift spotlight float-soft group relative flex items-center gap-3 px-4 py-3.5"
      style={{ "--float-delay": `${(index % 7) * 0.45}s` } as React.CSSProperties}
    >
      {tool.icon ? (
        <Image
          src={`/icons/tech/${tool.icon}.svg`}
          alt=""
          width={26}
          height={26}
          unoptimized
          loading="lazy"
          className={`h-[26px] w-[26px] shrink-0 transition-transform duration-300 group-hover:scale-110 ${
            tool.mono ? "[html[data-theme=light]_&]:brightness-[0.18]" : ""
          }`}
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md bg-[#0078c0] font-mono text-[11px] font-bold text-white transition-transform duration-300 group-hover:scale-110"
        >
          Ax
        </span>
      )}
      <span className="text-sm font-semibold">{tool.name}</span>

      <span
        role="tooltip"
        className="pointer-events-none absolute -top-2 left-1/2 z-20 w-max max-w-[240px] -translate-x-1/2 -translate-y-full rounded-lg bg-ink px-3 py-2 text-xs font-medium leading-snug text-paper opacity-0 shadow-lg transition-all duration-300 group-hover:-translate-y-[calc(100%+4px)] group-hover:opacity-100"
      >
        {tool.note}
      </span>
    </div>
  );
}

export default function ToolboxSection() {
  let tileIndex = 0;

  return (
    <section id="toolbox" className="bg-grid px-5 py-28 md:px-8 md:py-40">
      <SplitHeading className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
        The daily toolbox.
      </SplitHeading>
      <Fade delay={0.1}>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/60">
          The technologies behind the numbers on this page. Hover any of them
          for where it earned its place.
        </p>
      </Fade>

      <SpotlightGroup className="mt-16 space-y-12 md:mt-20">
        {groups.map((group) => (
          <Fade key={group.category}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink/50 md:col-span-3 md:pt-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3 md:col-span-9">
                {group.tools.map((tool) => (
                  <ToolTile key={tool.name} tool={tool} index={tileIndex++} />
                ))}
              </div>
            </div>
          </Fade>
        ))}
      </SpotlightGroup>
    </section>
  );
}
