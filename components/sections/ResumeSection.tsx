import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import PillLink from "@/components/ui/PillLink";
import { RESUME_PATH } from "@/lib/constants";

export default function ResumeSection() {
  return (
    <section id="resume" className="px-5 py-16 md:px-8 md:py-24">
      <div className="grad-depth relative overflow-hidden rounded-[1.5rem] px-7 py-20 text-ink md:px-14 md:py-28">
        <div
          className="grad-current pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="grad-signal pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full opacity-20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <SplitHeading className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Want the one-page version?
            </SplitHeading>
            <Fade delay={0.1}>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/75">
                Every metric on this page, condensed into a resume built for a
                60-second recruiter scan and a deeper read for the hiring panel
                that follows.
              </p>
            </Fade>
          </div>
          <Fade delay={0.15} className="md:col-span-4 md:justify-self-end">
            <PillLink href={RESUME_PATH} download arrow variant="signal">
              Download resume
            </PillLink>
          </Fade>
        </div>
      </div>
    </section>
  );
}
