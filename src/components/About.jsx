import { motion, MotionConfig } from "framer-motion";
import { FiShield, FiCreditCard, FiServer, FiLayout } from "react-icons/fi";
import SectionHeading, { Accent } from "./SectionHeading";
import { personalInfo } from "../data/personalInfo";

// maps the "icon" names used in personalInfo.js to real icons
const ICONS = {
  shield: FiShield,
  card: FiCreditCard,
  server: FiServer,
  layout: FiLayout,
};

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function About() {
  const { about, facts, highlights } = personalInfo;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        className="relative border-t border-line px-4 py-24 sm:px-6 lg:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="01"
            label="about"
            title={
              <>
                About <Accent>me</Accent>
              </>
            }
          />

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            {/* ---------- bio ---------- */}
            <motion.div {...reveal()} className="space-y-5">
              {about.map((paragraph, i) => (
                <p
                  key={paragraph}
                  className={`text-xl font-medium leading-snug tracking-tight sm:text-2xl ${
                    i === 0 ? "text-fg" : "text-muted"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* ---------- quick facts ---------- */}
            <motion.aside {...reveal(0.15)} className="card-3d h-fit p-6">
              <h3 className="text-base font-bold text-fg">Quick facts</h3>
              <dl className="mt-3 divide-y divide-line-strong">
                {facts.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-4 py-3"
                  >
                    <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                      {label}
                    </dt>
                    <dd className="text-right text-sm font-semibold text-fg">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.aside>
          </div>

          {/* ---------- highlights ---------- */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon, title, text }, i) => {
              const Icon = ICONS[icon];
              return (
                <motion.div
                  key={title}
                  {...reveal(i * 0.1)}
                  className="group card-3d p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-fg text-canvas transition-transform group-hover:-rotate-6">
                    {Icon && <Icon size={20} />}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-fg">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
