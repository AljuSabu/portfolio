import { useEffect, useState } from "react";
import { personalInfo } from "../data/personalInfo";

const INDEX_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

// Returns the current time like "14:05" in the given time zone, refreshed every 15 seconds.
function useClock(timeZone) {
  const getTime = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone,
    }).format(new Date());

  const [time, setTime] = useState(getTime);

  useEffect(() => {
    const id = setInterval(() => setTime(getTime()), 15000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);

  return time;
}

const colLabel = "font-mono text-xs uppercase tracking-[0.2em] text-faint";
const link =
  "text-body transition-colors hover:text-fg outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas rounded-sm";

export default function Footer() {
  const {
    email,
    github,
    linkedin,
    phone,
    phoneHref,
    location,
    resumeUrl,
    name,
  } = personalInfo;
  const { timezone, timezoneLabel } = personalInfo;
  const time = useClock(timezone);

  return (
    <footer className="relative overflow-hidden border-t border-line px-4 pt-16 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 text-sm md:grid-cols-4">
        {/* Index */}
        <div>
          <p className={colLabel}>Index</p>
          <ul className="mt-5 space-y-3">
            {INDEX_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Resume
              </a>
            </li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <p className={colLabel}>Connect</p>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`} className={`${link} break-all`}>
                Email
              </a>
            </li>
            <li>
              <a href={phoneHref} className={link}>
                {phone}
              </a>
            </li>
          </ul>
        </div>

        {/* Based in */}
        <div>
          <p className={colLabel}>Based in</p>
          <p className="mt-5 text-body">{location}</p>
          <p className="mt-3 flex items-center gap-2 font-mono text-body">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span>
              {time} {timezoneLabel}
            </span>
          </p>
        </div>

        {/* Copyright */}
        <div>
          <p className={colLabel}>
            <span className="align-middle text-lg leading-none">©</span>{" "}
            {new Date().getFullYear()}
          </p>
          <p className="mt-5 text-body">{name}</p>
          <p className="mt-3 text-muted">All rights reserved</p>
        </div>
      </div>

      {/* giant faded wordmark */}
      <div
        aria-hidden="true"
        className="mt-16 select-none overflow-hidden text-center"
      >
        <p className="whitespace-nowrap bg-linear-to-b from-fg/15 to-transparent bg-clip-text text-[clamp(2.5rem,13vw,13rem)] font-bold uppercase leading-none tracking-normal text-transparent">
          {name}
        </p>
      </div>
    </footer>
  );
}
