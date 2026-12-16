import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import LightLine from "../utils/LightLine";
import { Accent } from "./SectionHeading";
import { personalInfo } from "../data/personalInfo";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export default function Contact() {
  const { email, github, linkedin, contact } = personalInfo;
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  // clear the "Copied" timer if the component unmounts
  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked, ignore */
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className="relative border-t border-line px-4 py-24 sm:px-6 lg:py-32"
      >
        <div className="mx-auto max-w-6xl">
          {/* label, same style as SectionHeading */}
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-faint">№ 05</span>
            <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
            <span>contact</span>
          </p>

          {/* three big lines that go from dim to bright as you scroll */}
          <h2 className="mt-8 text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.04em] text-fg">
            {contact.lines.map((line, i) => (
              <LightLine
                key={line}
                max={0.4 + (0.6 * i) / (contact.lines.length - 1)}
              >
                {line}
              </LightLine>
            ))}
          </h2>

          <p className="mt-15 text-xl text-body sm:text-2xl">
            {contact.note} <Accent>{contact.noteAccent}</Accent>
          </p>

          {/* contact card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="card-3d mt-12 flex flex-col gap-6 rounded-3xl p-6 sm:p-8 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={`mailto:${email}`}
                className={`inline-flex items-center justify-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-semibold text-canvas transition-opacity hover:opacity-85 ${focusRing}`}
              >
                <FiMail aria-hidden="true" />
                Let&apos;s talk
              </a>

              <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-canvas py-1.5 pl-4 pr-1.5">
                <span className="font-mono text-sm text-body">{email}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:bg-fg hover:text-canvas ${focusRing}`}
                >
                  {copied ? (
                    <FiCheck aria-hidden="true" />
                  ) : (
                    <FiCopy aria-hidden="true" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              {/* announces "Copied" to screen readers */}
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied" : ""}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-canvas text-lg text-fg transition-colors hover:bg-fg hover:text-canvas ${focusRing}`}
              >
                <FiGithub aria-hidden="true" />
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-canvas text-lg text-fg transition-colors hover:bg-fg hover:text-canvas ${focusRing}`}
              >
                <FiLinkedin aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
