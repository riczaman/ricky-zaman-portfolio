"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Travel", href: "#travel" },
];

/** Centered floating glass pill; collapses to a full-screen menu on mobile. */
export default function Navigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* absolute, not fixed: the pill sits at the top of the page and
          scrolls away with it instead of covering content */}
      <header className="absolute inset-x-0 top-4 z-50 flex justify-center px-4 text-ink md:top-5">
        <nav className="glass-nav flex items-center gap-1 py-1.5 pl-4 pr-1.5 backdrop-blur-xl backdrop-saturate-150">
          <a
            href="#top"
            className="mr-1 text-[15px] font-bold tracking-tight md:mr-2"
          >
            Ricky Zaman
          </a>

          <div className="hidden items-center md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-[14px] font-medium text-ink/70 transition-colors duration-300 hover:bg-ink/8 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>

          <span
            className="mx-1 hidden h-5 w-px bg-ink/15 md:block"
            aria-hidden="true"
          />

          <ThemeToggle />

          <button
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-full transition-colors duration-300 hover:bg-ink/8 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span
              className={`h-[1.5px] w-4.5 bg-current transition-transform duration-300 ${
                open ? "translate-y-[3.25px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-4.5 bg-current transition-transform duration-300 ${
                open ? "-translate-y-[3.25px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-end bg-paper px-5 pb-12 transition-[opacity,visibility] duration-400 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-2" aria-label="Mobile">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-5xl font-bold tracking-tight"
              style={{
                transition: `transform 0.6s ${0.05 * i}s cubic-bezier(0.19,1,0.22,1), opacity 0.6s ${0.05 * i}s`,
                transform: open ? "translateY(0)" : "translateY(24px)",
                opacity: open ? 1 : 0,
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
