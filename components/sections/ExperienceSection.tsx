import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import { experiences } from "@/data";

/* Brand SVGs where we have them; monogram tiles for the rest. */
const logos: Record<string, { src: string; alt: string } | { monogram: string }> = {
  "engineering-manager": { src: "/icons/companies/td.svg", alt: "TD Bank" },
  "devsecops-engineer": { src: "/icons/companies/td.svg", alt: "TD Bank" },
  "infrastructure-analyst": { src: "/icons/companies/td.svg", alt: "TD Bank" },
  "fullstack-developer": { src: "/icons/companies/td.svg", alt: "TD Bank" },
  "palomino-fullstack": { monogram: "PS" },
  "otbs-web-developer": { monogram: "ON" },
  "healthcare-professional": {
    src: "/icons/companies/princess-margaret.svg",
    alt: "Princess Margaret Cancer Centre",
  },
};

/* Bolds the numbers a recruiter scans for: $2M+, 70%, 3×, 18, 50+ ... */
const METRIC = /((?:\$)?\d[\d,.]*(?:%|×|\+)?(?:[KMB]\+?)?)/g;

function Achievement({ text }: { text: string }) {
  const parts = text.split(METRIC);
  return (
    <li className="border-l-2 border-ink/10 pl-4 text-[15px] leading-relaxed text-ink/65 transition-colors duration-300 hover:border-cobalt/60 hover:text-ink">
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-bold text-ink">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </li>
  );
}

/**
 * Timeline rows: logo, period, and company on the left; role, summary,
 * and bolded key achievements on the right. No pinning or stacking.
 */
export default function ExperienceSection() {
  return (
    <section id="experience" className="px-5 py-28 md:px-8 md:py-40">
      <SplitHeading className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
        Seven roles, one throughline: precision at scale.
      </SplitHeading>

      <div className="mt-16 md:mt-24">
        {experiences.map((xp, i) => {
          const logo = logos[xp.id];
          return (
            <Fade key={xp.id} delay={Math.min(i * 0.04, 0.16)}>
              <article className="grid grid-cols-1 gap-5 border-t border-ink/12 py-10 md:grid-cols-12 md:gap-8 md:py-12">
                <div className="md:col-span-3">
                  <div className="flex items-center gap-3">
                    {logo && "src" in logo ? (
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-md">
                        {/* eslint-disable-next-line @next/next/no-img-element -- brand SVGs render 1:1, no optimizer pass needed */}
                        <img
                          src={logo.src}
                          alt={logo.alt}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink/12 bg-card font-mono text-[13px] font-bold text-ink/70 shadow-md"
                      >
                        {logo && "monogram" in logo ? logo.monogram : ""}
                      </span>
                    )}
                    <p className="text-[15px] font-semibold leading-snug">
                      {xp.company}
                    </p>
                  </div>
                  <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.1em] text-muted">
                    {xp.period}
                  </p>
                </div>

                <div className="md:col-span-9">
                  <h3 className="text-2xl font-bold leading-tight tracking-tight md:text-3xl">
                    {xp.role}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/65 md:text-base">
                    {xp.summary}
                  </p>
                  <ul className="mt-6 max-w-2xl space-y-3.5">
                    {xp.achievements.map((a) => (
                      <Achievement key={a} text={a} />
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {xp.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Fade>
          );
        })}
      </div>
    </section>
  );
}
