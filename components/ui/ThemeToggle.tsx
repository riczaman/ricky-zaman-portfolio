"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Flips the data-theme attribute set pre-hydration in layout.tsx.
 * No React state: the visible icon is chosen by CSS off the html
 * attribute, so the button never renders a stale frame.
 */
export default function ThemeToggle() {
  const toggle = () => {
    const next =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: theme still applies for this visit */
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="flex h-9 w-9 items-center justify-center rounded-full text-ink/70 transition-colors duration-300 hover:bg-ink/8 hover:text-ink"
    >
      <Sun
        size={16}
        strokeWidth={1.75}
        className="hidden [html[data-theme=dark]_&]:block"
        aria-hidden="true"
      />
      <Moon
        size={16}
        strokeWidth={1.75}
        className="hidden [html[data-theme=light]_&]:block"
        aria-hidden="true"
      />
    </button>
  );
}
