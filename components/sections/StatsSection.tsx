import Counter from "@/components/gsap/Counter";
import Fade from "@/components/gsap/Fade";
import SpotlightGroup from "@/components/gsap/SpotlightGroup";

const stats = [
  {
    value: 7,
    suffix: "+",
    label: "Years in tech",
    detail: "From first commit to leading squads",
    gradient: "grad-current",
  },
  {
    value: 2,
    prefix: "$",
    suffix: "M+",
    label: "Annual savings",
    detail: "Cloud and automation programs",
    gradient: "grad-bloom",
  },
  {
    value: 3,
    suffix: "×",
    label: "Deployment velocity",
    detail: "CI/CD and platform investments",
    gradient: "grad-signal",
  },
  {
    value: 12,
    suffix: "+",
    label: "Engineers led",
    detail: "100% retention across squads",
    gradient: "grad-depth",
  },
];

export default function StatsSection() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <SpotlightGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => {
          return (
            <Fade key={stat.label} delay={i * 0.08} className="h-full">
              <div className="card card-lift spotlight flex h-full flex-col gap-8 p-7 md:p-8">
                <span
                  className={`${stat.gradient} h-1 w-12 rounded-full`}
                  aria-hidden="true"
                />
                <div>
                  <p className="whitespace-nowrap text-[clamp(2.75rem,4.5vw,4rem)] font-bold leading-none tracking-tight">
                    <Counter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-3 text-base font-semibold">{stat.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/55">
                    {stat.detail}
                  </p>
                </div>
              </div>
            </Fade>
          );
        })}
      </SpotlightGroup>
    </section>
  );
}
