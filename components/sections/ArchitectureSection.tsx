import Fade from "@/components/gsap/Fade";
import InViewClass from "@/components/gsap/InViewClass";
import SplitHeading from "@/components/gsap/SplitHeading";

interface Pattern {
  id: string;
  title: string;
  description: string;
  diagram: React.ReactNode;
}

const stroke = {
  stroke: "currentColor",
  fill: "none",
  strokeWidth: 1.5,
} as const;
const faint = { ...stroke, strokeOpacity: 0.4 } as const;
const wire = { ...stroke, strokeOpacity: 0.3, strokeWidth: 1.2 } as const;

/* Each pattern gets its own schematic. */

function MultiRegionDiagram() {
  return (
    <svg viewBox="0 0 280 160" className="h-24 w-full max-w-[220px]" aria-hidden="true">
      {/* global load balancer */}
      <circle cx="140" cy="28" r="16" {...stroke} />
      <line x1="128" y1="28" x2="152" y2="28" {...wire} />
      <path d="M133 17 C138 28 138 28 133 39 M147 17 C142 28 142 28 147 39" {...wire} />
      {/* two active regions */}
      <rect x="28" y="86" width="92" height="52" rx="8" {...faint} />
      <rect x="160" y="86" width="92" height="52" rx="8" {...faint} />
      <rect x="42" y="100" width="28" height="22" rx="4" {...wire} />
      <rect x="78" y="100" width="28" height="22" rx="4" {...wire} />
      <rect x="174" y="100" width="28" height="22" rx="4" {...wire} />
      <rect x="210" y="100" width="28" height="22" rx="4" {...wire} />
      {/* routes + replication */}
      <line x1="128" y1="40" x2="80" y2="86" {...wire} />
      <line x1="152" y1="40" x2="200" y2="86" {...wire} />
      <path d="M120 112 h40" {...wire} strokeDasharray="4 4" />
    </svg>
  );
}

function PipelineDiagram() {
  return (
    <svg viewBox="0 0 280 160" className="h-24 w-full max-w-[220px]" aria-hidden="true">
      {/* stages */}
      <rect x="14" y="66" width="44" height="30" rx="6" {...faint} />
      <rect x="76" y="66" width="44" height="30" rx="6" {...faint} />
      <rect x="162" y="66" width="44" height="30" rx="6" {...faint} />
      <rect x="224" y="66" width="44" height="30" rx="6" {...stroke} />
      <line x1="58" y1="81" x2="76" y2="81" {...wire} />
      <line x1="206" y1="81" x2="224" y2="81" {...wire} />
      {/* policy gate: shield between stages */}
      <path d="M141 60 l14 6 v14 c0 10 -6 16 -14 20 c-8 -4 -14 -10 -14 -20 v-14 z" {...stroke} />
      <path d="M134 78 l5 5 l10 -10" {...stroke} />
      <line x1="120" y1="81" x2="127" y2="81" {...wire} />
      <line x1="155" y1="81" x2="162" y2="81" {...wire} />
      {/* progressive rollout ticks */}
      <line x1="230" y1="110" x2="238" y2="110" {...wire} />
      <line x1="230" y1="118" x2="248" y2="118" {...wire} />
      <line x1="230" y1="126" x2="260" y2="126" {...wire} />
    </svg>
  );
}

function MicroservicesDiagram() {
  return (
    <svg viewBox="0 0 280 160" className="h-24 w-full max-w-[220px]" aria-hidden="true">
      {/* gateway */}
      <rect x="112" y="14" width="56" height="24" rx="12" {...stroke} />
      {/* services */}
      <rect x="26" y="64" width="52" height="28" rx="6" {...faint} />
      <rect x="114" y="64" width="52" height="28" rx="6" {...faint} />
      <rect x="202" y="64" width="52" height="28" rx="6" {...faint} />
      <line x1="128" y1="38" x2="56" y2="64" {...wire} />
      <line x1="140" y1="38" x2="140" y2="64" {...wire} />
      <line x1="152" y1="38" x2="224" y2="64" {...wire} />
      {/* event bus */}
      <line x1="26" y1="126" x2="254" y2="126" {...stroke} />
      <line x1="52" y1="92" x2="52" y2="126" {...wire} strokeDasharray="4 4" />
      <line x1="140" y1="92" x2="140" y2="126" {...wire} strokeDasharray="4 4" />
      <line x1="228" y1="92" x2="228" y2="126" {...wire} strokeDasharray="4 4" />
    </svg>
  );
}

function GenAIDiagram() {
  return (
    <svg viewBox="0 0 280 160" className="h-24 w-full max-w-[220px]" aria-hidden="true">
      {/* ingestion */}
      <rect x="14" y="24" width="48" height="26" rx="6" {...faint} />
      {/* vector store cylinder */}
      <ellipse cx="118" cy="30" rx="24" ry="8" {...stroke} />
      <path d="M94 30 v24 c0 4.5 10.7 8 24 8 s24 -3.5 24 -8 v-24" {...stroke} />
      <line x1="62" y1="37" x2="94" y2="37" {...wire} />
      {/* orchestrator */}
      <rect x="178" y="24" width="52" height="26" rx="6" {...faint} />
      <line x1="142" y1="37" x2="178" y2="37" {...wire} />
      {/* guarded model call: sparkle in a box */}
      <rect x="178" y="96" width="52" height="34" rx="6" {...stroke} />
      <path d="M204 103 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" {...stroke} />
      <line x1="204" y1="50" x2="204" y2="96" {...wire} />
      {/* audit log */}
      <rect x="26" y="100" width="44" height="26" rx="6" {...faint} />
      <line x1="70" y1="113" x2="178" y2="113" {...wire} strokeDasharray="4 4" />
    </svg>
  );
}

function PlatformDiagram() {
  return (
    <svg viewBox="0 0 280 160" className="h-24 w-full max-w-[220px]" aria-hidden="true">
      {/* product teams */}
      <rect x="30" y="18" width="56" height="26" rx="6" {...faint} />
      <rect x="112" y="18" width="56" height="26" rx="6" {...faint} />
      <rect x="194" y="18" width="56" height="26" rx="6" {...faint} />
      <line x1="58" y1="44" x2="58" y2="70" {...wire} />
      <line x1="140" y1="44" x2="140" y2="70" {...wire} />
      <line x1="222" y1="44" x2="222" y2="70" {...wire} />
      {/* paved-road platform slab */}
      <rect x="22" y="70" width="236" height="30" rx="8" {...stroke} />
      {/* infra layers underneath */}
      <line x1="40" y1="116" x2="240" y2="116" {...faint} />
      <line x1="58" y1="132" x2="222" y2="132" {...wire} />
      <line x1="76" y1="148" x2="204" y2="148" {...wire} strokeOpacity="0.2" />
    </svg>
  );
}

const patterns: Pattern[] = [
  {
    id: "cloud",
    title: "Multi-region cloud",
    description:
      "Active-active Azure regions behind a global load balancer, with regional failover and zero-downtime deploys.",
    diagram: <MultiRegionDiagram />,
  },
  {
    id: "devsecops",
    title: "DevSecOps pipeline",
    description:
      "Zero-trust CI/CD: code scan, policy gate, container build, signed artifact, progressive rollout.",
    diagram: <PipelineDiagram />,
  },
  {
    id: "microservices",
    title: "Microservices topology",
    description:
      "Domain-aligned services behind an API gateway, with an event bus decoupling write and read paths.",
    diagram: <MicroservicesDiagram />,
  },
  {
    id: "ai",
    title: "GenAI platform",
    description:
      "Retrieval-augmented pipeline: ingestion, vector store, orchestration layer, guarded model calls, audit log.",
    diagram: <GenAIDiagram />,
  },
  {
    id: "platform",
    title: "Internal platform layer",
    description:
      "A self-service platform layer giving product teams paved-road infra, observability, and security by default.",
    diagram: <PlatformDiagram />,
  },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="px-5 py-28 md:px-8 md:py-40">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <SplitHeading className="text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
              Patterns I reach for.
            </SplitHeading>
            <Fade delay={0.1}>
              <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-ink/60">
                The recurring shapes behind the systems above. Every one of
                them is running in production today.
              </p>
            </Fade>
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {patterns.map((pattern, i) => (
            <Fade key={pattern.id} delay={i * 0.04}>
              <div className="grid grid-cols-1 items-center gap-6 border-t border-ink/15 py-9 sm:grid-cols-[1fr_auto] sm:gap-12">
                <div>
                  <h3 className="text-xl font-semibold md:text-2xl">
                    {pattern.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-ink/60">
                    {pattern.description}
                  </p>
                </div>
                <InViewClass className="draw-line hidden text-ink sm:block">
                  {pattern.diagram}
                </InViewClass>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
