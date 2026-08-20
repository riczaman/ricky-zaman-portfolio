import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import { certifications, education, skillGroups } from "@/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="mx-auto w-full max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SplitHeading className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
        Skills
      </SplitHeading>

      <div className="mt-14 md:mt-16">
        {skillGroups.map((group, i) => (
          <Fade key={group.category} delay={Math.min(i * 0.04, 0.16)}>
            <div className="grid grid-cols-1 gap-4 border-t border-ink/12 py-7 md:grid-cols-12 md:gap-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:col-span-3 md:pt-1">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2 md:col-span-9">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Fade>
        ))}
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-ink/12 pt-10 md:grid-cols-2 md:gap-16">
        {[
          ["Certifications", certifications],
          ["Education", education],
        ].map(([heading, list]) => (
          <Fade key={heading as string}>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {heading as string}
              </h3>
              <dl className="mt-5 divide-y divide-ink/10">
                {(list as { label: string; detail: string }[]).map((item, i) => (
                  <div key={`${item.label}-${i}`} className="py-4">
                    <dt className="text-[15px] font-semibold">{item.label}</dt>
                    <dd className="mt-1 text-[14px] leading-relaxed text-ink/60">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Fade>
        ))}
      </div>
    </section>
  );
}
