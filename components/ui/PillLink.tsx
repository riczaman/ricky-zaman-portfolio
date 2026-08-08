import { ArrowRight } from "lucide-react";

type PillLinkProps = {
  href: string;
  variant?: "ink" | "paper" | "outline" | "ghost" | "signal";
  arrow?: boolean;
  download?: boolean;
  className?: string;
  children: string;
};

/** Pill button whose label rolls up and is replaced from below on hover. */
export default function PillLink({
  href,
  variant = "ink",
  arrow = false,
  download,
  className,
  children,
}: PillLinkProps) {
  const variantClass =
    variant === "paper"
      ? "btn-pill--paper"
      : variant === "outline"
        ? "btn-pill--outline"
        : variant === "ghost"
          ? "btn-pill--ghost"
          : variant === "signal"
            ? "btn-pill--signal"
            : "";

  const label = (
    <span className="inline-flex items-center gap-1.5">
      {children}
      {arrow && (
        <ArrowRight
          size={15}
          strokeWidth={2}
          className="transition-transform duration-300 group-hover/pill:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </span>
  );

  return (
    <a
      href={href}
      download={download}
      className={`btn-pill group/pill ${variantClass} ${className ?? ""}`}
    >
      <span className="btn-pill__label">{label}</span>
      <span className="btn-pill__label btn-pill__label--hover" aria-hidden="true">
        {label}
      </span>
    </a>
  );
}
