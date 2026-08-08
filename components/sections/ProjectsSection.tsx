import Image from "next/image";
import CurtainPanel from "@/components/gsap/CurtainPanel";
import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import { projects } from "@/data";

/* photography matched to each system, tinted into the brand palette */
const media: Record<string, { image: string; alt: string; tint: string }> = {
  "enterprise-ai-platform": {
    image: "/images/projects/ai-platform.jpg",
    alt: "Macro photograph of a circuit board",
    tint: "var(--grad-current)",
  },
  "cloud-modernization": {
    image: "/images/projects/cloud-modernization.jpg",
    alt: "Server racks in a data center",
    tint: "var(--grad-depth)",
  },
  "devsecops-transformation": {
    image: "/images/projects/devsecops.jpg",
    alt: "Padlock resting on a backlit keyboard",
    tint: "var(--grad-bloom)",
  },
  "digital-banking-platform": {
    image: "/images/projects/digital-banking.jpg",
    alt: "Hands using a bank card at a laptop",
    tint: "var(--grad-signal)",
  },
  "intelligent-process-automation": {
    image: "/images/projects/process-automation.jpg",
    alt: "Analytics dashboard on a screen",
    tint: "var(--grad-current)",
  },
};

const fallbackImages = Object.values(media);

export default function ProjectsSection() {
  return (
    <section id="projects" className="px-5 py-28 md:px-8 md:py-40">
      <header>
        <SplitHeading className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          Work I built and led.
        </SplitHeading>
      </header>

      <div className="mt-20 space-y-24 md:mt-28 md:space-y-36">
        {projects.map((project, i) => {
          const m =
            media[project.id] ?? fallbackImages[i % fallbackImages.length]!;
          return (
            <article
              key={project.id}
              className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8"
            >
              <div className="group md:col-span-5">
                <CurtainPanel
                  parallax
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] shadow-[var(--shadow-rest)] transition-shadow duration-500 group-hover:shadow-[var(--shadow-lift)]"
                >
                  <Image
                    src={m.image}
                    alt={m.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <span
                    className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
                    style={{ background: m.tint }}
                    aria-hidden="true"
                  />
                </CurtainPanel>
              </div>

              <div className="md:col-span-6 md:col-start-7">
                <Fade>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink/50">
                    {project.category}
                  </p>
                  <h3 className="mt-4 text-3xl font-bold leading-[1.05] tracking-tight md:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-lg font-semibold">{project.impact}</p>
                </Fade>
                <Fade delay={0.08}>
                  <p className="mt-6 text-[15px] leading-relaxed text-ink/60">
                    {project.challenge}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink/75">
                    {project.solution}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </Fade>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
