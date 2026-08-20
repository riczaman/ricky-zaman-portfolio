import { RESUME_PATH, SOCIAL_LINKS } from "@/lib/constants";

const links = [
  { label: "Email", href: `mailto:${SOCIAL_LINKS.email}` },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, external: true },
  { label: "GitHub", href: SOCIAL_LINKS.github, external: true },
  { label: "Resume", href: RESUME_PATH, download: true },
];

/** One quiet strip: name on the left, ways to reach me on the right. */
export default function Footer() {
  return (
    <footer className="border-t border-ink/12 px-5 py-10 md:px-8">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="text-[15px] font-bold tracking-tight">Ricky Zaman</p>
          <p className="mt-1 text-[13px] text-muted">
            Engineering manager and product owner. Toronto, ON
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              download={link.download}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="link-under text-[14px] font-medium text-ink/75 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
