import Image from "next/image";
import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import { caseStudies } from "@/data";

/** Case studies in a fixed order: problem, my role, what I built, what changed. */
export default function WorkSection() {
  return (
    <section id="work" className="mx-auto w-full max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SplitHeading className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
        Selected work
      </SplitHeading>

      <div className="mt-14 space-y-16 md:mt-16 md:space-y-20">
        {caseStudies.map((cs) => (
          <Fade key={cs.id}>
            <article className="grid grid-cols-1 gap-8 border-t border-ink/12 pt-9 md:grid-cols-12 md:gap-10 md:pt-11">
              <div className="md:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-ink/10">
                  <Image
                    src={cs.image}
                    alt={cs.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {cs.category}
                </p>
                <h3 className="mt-2 text-2xl font-bold leading-tight tracking-tight md:text-3xl">
                  {cs.title}
                </h3>
              </div>

              <div className="md:col-span-7">
                <dl className="divide-y divide-ink/10 border-y border-ink/10">
                  {[
                    ["Problem", cs.problem],
                    ["My role", cs.role],
                    ["What I built", cs.solution],
                  ].map(([label, body]) => (
                    <div
                      key={label}
                      className="grid gap-1.5 py-4 sm:grid-cols-[108px_1fr] sm:gap-6"
                    >
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                        {label}
                      </dt>
                      <dd className="text-[15px] leading-relaxed text-ink/70">
                        {body}
                      </dd>
                    </div>
                  ))}
                  <div className="grid gap-1.5 py-4 sm:grid-cols-[108px_1fr] sm:gap-6">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                      Outcome
                    </dt>
                    <dd>
                      <ul className="space-y-1.5">
                        {cs.outcomes.map((o) => (
                          <li key={o} className="text-[15px] font-medium leading-snug">
                            {o}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cs.tech.map((t) => (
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
