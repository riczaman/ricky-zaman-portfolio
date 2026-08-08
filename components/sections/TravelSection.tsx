import Image from "next/image";
import HorizontalPan from "@/components/gsap/HorizontalPan";
import { travelDestinations } from "@/data";

/**
 * Vertical scroll pans horizontally across the destinations. The
 * heading lives inside the pinned pane as the first panel, so nothing
 * overlays the photos while the section is pinned.
 */
export default function TravelSection() {
  return (
    <div id="travel">
      <HorizontalPan>
        <div className="flex shrink-0 items-center gap-4 px-5 md:gap-6 md:px-8">
          <div className="w-[82vw] shrink-0 pr-4 sm:w-[60vw] md:w-[30vw] md:pr-10">
            <h2 className="text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              Off the clock, around the world.
            </h2>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink/60">
              Nine places that reset how I think, from Dhaka to Queenstown.
            </p>
          </div>

          {travelDestinations.map((place) => (
            <figure
              key={place.id}
              className="group relative h-[62vh] w-[78vw] shrink-0 overflow-hidden rounded-[1.25rem] sm:w-[52vw] md:h-[64vh] md:w-[32vw]"
            >
              <Image
                src={place.image}
                alt={`${place.city}, ${place.country}`}
                fill
                sizes="(max-width: 640px) 78vw, (max-width: 768px) 52vw, 32vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#04121a]/80 via-[#04121a]/15 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-[#e9f1f2] md:p-7">
                <p className="text-[13px] font-medium uppercase tracking-[0.12em] opacity-80">
                  {place.country}
                </p>
                <p className="mt-1.5 text-3xl font-bold leading-none tracking-tight md:text-4xl">
                  {place.city}
                </p>
                <p className="mt-2.5 max-w-[28ch] text-sm leading-snug opacity-0 transition-all duration-500 group-hover:opacity-90 md:translate-y-2 md:group-hover:translate-y-0">
                  {place.blurb}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </HorizontalPan>
    </div>
  );
}
