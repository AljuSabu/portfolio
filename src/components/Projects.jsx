import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, MotionConfig, AnimatePresence } from "framer-motion";
import {
  FiExternalLink,
  FiGithub,
  FiImage,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import SectionHeading, { Accent } from "./SectionHeading";
import { personalInfo } from "../data/personalInfo";

// Loads every image in src/assets/projects/ at build time.
// A missing file does NOT break the build, that card just shows the placeholder.
const imageModules = import.meta.glob(
  "../assets/projects/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  },
);

const IMAGES = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => [
    path
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, ""),
    url,
  ]),
);

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const btnBase =
  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200";
const btnPrimary = `${btnBase} bg-fg text-canvas hover:opacity-85 ${focusRing}`;
const btnOutline = `${btnBase} border-2 border-fg text-fg hover:bg-fg hover:text-canvas ${focusRing}`;

// Big image popup. Rendered into document.body (a "portal") so no parent
// transform can break position: fixed.
function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    // stop the page behind from scrolling while the popup is open
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [image, onClose]);

  return createPortal(
    <AnimatePresence>
      {image && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${image.title} screenshot`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={onClose}
          className="fixed inset-0 z-100 flex cursor-zoom-out items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl cursor-default"
          >
            <img
              src={image.src}
              alt={`${image.title} screenshot`}
              className="block max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close image"
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition-colors duration-200 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <FiX className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ProjectCard({ project, index, onOpen }) {
  const { title, subtitle, note, description, tech, image, demo, github } =
    project;
  const src = IMAGES[image];
  const hasLinks = Boolean(demo || github);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: (index % 2) * 0.12 }}
      className="card-3d flex flex-col overflow-hidden"
    >
      {/* Screenshot or placeholder */}
      <div className="p-3 pb-0">
        <div className="aspect-15/9 overflow-hidden rounded-xl bg-canvas">
          {src ? (
            <button
              type="button"
              onClick={() => onOpen({ src, title })}
              aria-label={`View ${title} screenshot larger`}
              className="group relative block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
            >
              <img
                src={src}
                alt={`${title} screenshot`}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-canvas/80 text-fg opacity-100 backdrop-blur transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
              >
                <FiMaximize2 className="h-4 w-4" />
              </span>
            </button>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-faint">
              <FiImage className="h-8 w-8" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                {title} preview
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-fg">
              {title}
            </h3>
            <p className="mt-1 text-sm text-muted">{subtitle}</p>
          </div>
          {note && (
            <span className="shrink-0 rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
              {note}
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-body">{description}</p>

        <ul
          className="mt-5 flex flex-wrap gap-2"
          aria-label={`${title} tech stack`}
        >
          {tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-line-strong bg-canvas px-3 py-1 font-mono text-xs text-body shadow-sm"
            >
              {t}
            </li>
          ))}
        </ul>

        {/* mt-auto keeps the buttons at the bottom so both cards in a row line up */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className={btnPrimary}
            >
              Live Demo
              <FiExternalLink aria-hidden="true" />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className={btnOutline}
            >
              <FiGithub aria-hidden="true" />
              GitHub
            </a>
          )}
          {!hasLinks && (
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
              Links coming soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { projects } = personalInfo;
  const [active, setActive] = useState(null); // { src, title } or null
  const closeLightbox = useCallback(() => setActive(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        className="relative border-t border-line px-4 py-24 sm:px-6 lg:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="03"
            label="projects"
            title={
              <>
                Selected <Accent>work</Accent>
              </>
            }
          />

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={i}
                onOpen={setActive}
              />
            ))}
          </div>
        </div>
      </section>
      <Lightbox image={active} onClose={closeLightbox} />
    </MotionConfig>
  );
}
