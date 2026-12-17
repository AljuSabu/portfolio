import { motion, MotionConfig } from "framer-motion";
import { FiBookOpen, FiAward } from "react-icons/fi";
import SectionHeading, { Accent } from "./SectionHeading";
import { personalInfo } from "../data/personalInfo";

const { degree, certification } = personalInfo.education;

// Same fade-up reveal used in the other sections
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut", delay },
});

function IconTile({ children }) {
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-fg text-canvas">
      {children}
    </span>
  );
}

export default function Education() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="education"
        className="relative border-t border-line px-4 py-24 sm:px-6 lg:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="04"
            label="education"
            title={
              <>
                Education & <Accent>training</Accent>
              </>
            }
          />

          <div className="grid gap-6 md:grid-cols-2">
            {/* Degree */}
            <motion.article
              {...fadeUp(0)}
              className="card-3d flex flex-col p-6 sm:p-8"
            >
              <IconTile>
                <FiBookOpen className="h-5 w-5" aria-hidden="true" />
              </IconTile>

              <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {degree.period}
              </p>
              <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-fg">
                {degree.title}
              </h3>
              <p className="mt-2 text-body">{degree.institution}</p>
            </motion.article>

            {/* Certification */}
            <motion.article
              {...fadeUp(0.1)}
              className="card-3d flex flex-col p-6 sm:p-8"
            >
              <IconTile>
                <FiAward className="h-5 w-5" aria-hidden="true" />
              </IconTile>

              <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Certification · {certification.year}
              </p>
              <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-fg">
                {certification.title}
              </h3>
              <p className="mt-2 text-body">{certification.issuer}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {certification.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-line-strong bg-canvas px-3 py-1.5 font-mono text-xs text-body shadow-sm"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </motion.article>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
