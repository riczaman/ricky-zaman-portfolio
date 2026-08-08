"use client";

import { useActionState } from "react";
import { ArrowUpRight } from "lucide-react";
import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import { socialLinks } from "@/data";
import { SOCIAL_LINKS } from "@/lib/constants";
import { submitContactForm } from "@/app/actions/contact";

const initialState = { success: false, message: "" };

const inputClass =
  "w-full border-b border-ink/25 bg-transparent py-3 text-base outline-none transition-colors duration-300 focus:border-ink placeholder:text-ink/35";

export default function ContactSection() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );

  return (
    <footer id="contact" className="px-5 pb-10 pt-28 md:px-8 md:pt-40">
      <Fade>
        <p className="mb-5 text-[15px] font-medium text-muted">( Contact )</p>
      </Fade>
      <SplitHeading className="text-[11vw] font-extrabold uppercase leading-[0.95] tracking-tight md:text-[7.5vw]">
        {"Let's build something together"}
      </SplitHeading>

      <Fade delay={0.1}>
        <a
          href={`mailto:${SOCIAL_LINKS.email}`}
          className="link-under group mt-10 inline-flex items-center gap-3 text-2xl font-semibold tracking-tight md:text-4xl"
        >
          {SOCIAL_LINKS.email}
          <ArrowUpRight
            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </Fade>

      <div className="mt-20 grid grid-cols-1 gap-16 md:mt-28 md:grid-cols-12">
        <Fade className="md:col-span-6">
          <form action={formAction} className="space-y-8">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-ink/50"
              >
                Name
              </label>
              <input id="name" name="name" required className={inputClass} />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-ink/50"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-ink/50"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                maxLength={2000}
                className={`${inputClass} resize-none`}
              />
            </div>

            <button type="submit" disabled={isPending} className="btn-pill disabled:opacity-60">
              <span className="btn-pill__label">
                {isPending ? "Sending..." : "Send message"}
              </span>
              <span
                className="btn-pill__label btn-pill__label--hover"
                aria-hidden="true"
              >
                {isPending ? "Sending..." : "Send message"}
              </span>
            </button>

            {state.message && (
              <p
                className={`text-sm font-medium ${
                  state.success ? "text-ink" : "text-[#ff7a66]"
                }`}
                role="status"
              >
                {state.message}
              </p>
            )}
          </form>
        </Fade>

        <Fade delay={0.1} className="md:col-span-4 md:col-start-9">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink/50">
            Elsewhere
          </h3>
          <ul className="mt-5 space-y-3">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.icon === "mail" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="link-under text-lg font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-xs text-[15px] leading-relaxed text-ink/60">
            Open to senior engineering leadership roles, Toronto and remote.
          </p>
        </Fade>
      </div>

      <div className="mt-24 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-6">
        <p className="text-xs text-ink/45">
          © {new Date().getFullYear()} Ricky Zaman. Built with Next.js. Travel
          photos: Unsplash, plus CC BY (Flickr) and CC BY-SA (Wikimedia
          Commons) works.
        </p>
        <a href="#top" className="link-under text-xs font-medium text-ink/60">
          Back to top
        </a>
      </div>
    </footer>
  );
}
