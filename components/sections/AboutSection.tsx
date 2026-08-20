import Fade from "@/components/gsap/Fade";

const rows = [
  {
    label: "Currently",
    value:
      "Managing Engineer at TD Bank Group, leading 9 engineers and acting as product owner for the procurement technology roadmap.",
  },
  {
    label: "Previously",
    value:
      "Senior DevSecOps engineer, full stack solutions engineer, and developer across TD and TD Securities. Before the bank, Palomino Systems and the Ontario Treasury Board Secretariat.",
  },
  {
    label: "Before that",
    value:
      "Studied Medical Radiation Sciences at the University of Toronto, then moved into software in 2018.",
  },
  {
    label: "Stack",
    value:
      "Azure, Azure OpenAI, Azure AI Search, React, Python, C#/.NET, Terraform, Kubernetes, Splunk.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="rounded-2xl border border-ink/10 bg-card/40 sm:rounded-3xl">
        <div className="grid gap-10 px-6 py-12 sm:px-9 sm:py-14 md:grid-cols-2 md:gap-16 md:px-12 md:py-16">
          <Fade>
            <p className="max-w-[22ch] text-[clamp(30px,5.6vw,52px)] font-light leading-[1.05] tracking-tight">
              I build enterprise AI, cloud, and automation products, and lead
              the team that ships them.
            </p>
          </Fade>

          <Fade delay={0.08}>
            <div className="divide-y divide-ink/10">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-2 py-5 sm:grid-cols-[110px_1fr] sm:gap-6"
                >
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                    {row.label}
                  </span>
                  <span className="text-[15px] leading-relaxed text-ink/75">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}
