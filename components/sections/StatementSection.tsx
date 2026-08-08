import SplitHeading from "@/components/gsap/SplitHeading";

/** Full-width typographic statement between the resume half and the work half. */
export default function StatementSection() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-36">
      <SplitHeading className="text-[9vw] font-extrabold uppercase leading-[0.95] tracking-tight md:text-[6.5vw]">
        {"Precision doesn't change industries. It changes tools."}
      </SplitHeading>
    </section>
  );
}
