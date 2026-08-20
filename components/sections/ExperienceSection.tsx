import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import { experiences } from "@/data";

/* Bolds the figures a recruiter scans for: 9, 300+, 8,600+, 50%, 70+ */
const METRIC = /((?:\$)?\d[\d,.]*(?:%|\+)?(?:[KMB]\+?)?)/g;

function Achievement({ text }: { text: string }) {
  const parts = text.split(METRIC);
  return (
    <li className="border-l border-ink/12 pl-4 text-[15px] leading-relaxed text-ink/65">
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </li>
  );
}

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-6xl px-5 py-24 md:px-8 md:py-32"
    >
      <SplitHeading className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
        Experience
      </SplitHeading>

      <div className="mt-14 md:mt-16">
        {experiences.map((xp, i) => (
          <Fade key={xp.id} delay={Math.min(i * 0.04, 0.16)}>
            <article className="grid grid-cols-1 gap-5 border-t border-ink/12 py-9 md:grid-cols-12 md:gap-8 md:py-11">
              <div className="md:col-span-4">
                <h3 className="text-xl font-bold leading-tight tracking-tight md:text-2xl">
                  {xp.role}
                </h3>
                <p className="mt-1.5 text-[15px] font-medium text-ink/75">
                  {xp.company}
                </p>
                <p className="mt-2 font-mono text-[11.5px] uppercase tracking-[0.1em] text-muted">
                  {xp.period}
                </p>
                <p className="mt-1 font-mono text-[11.5px] uppercase tracking-[0.1em] text-muted">
                  {xp.location}
                </p>
              </div>

              <div className="md:col-span-8">
                <p className="max-w-2xl text-[15px] leading-relaxed text-ink/70 md:text-base">
                  {xp.summary}
                </p>
                <ul className="mt-5 max-w-2xl space-y-3">
                  {xp.achievements.map((a) => (
                    <Achievement key={a} text={a} />
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {xp.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Fade>
        ))}
      </div>
    </section>
  );
}
