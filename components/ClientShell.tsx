import SmoothScroll from "@/components/gsap/SmoothScroll";
import Navigation from "@/components/ui/Navigation";

export default function ClientShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScroll>
      <div className="noise-overlay" aria-hidden="true" />
      <Navigation />
      <main id="top">{children}</main>
    </SmoothScroll>
  );
}
