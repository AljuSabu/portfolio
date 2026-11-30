import { motion } from "framer-motion";

// Serif-italic accent word for headings, e.g. <Accent>tools</Accent>
export function Accent({ children }) {
  return (
    <span className="font-accent text-[1.1em] font-normal italic tracking-normal">
      {children}
    </span>
  );
}

// Reusable heading for every section.
// Usage: <SectionHeading index="02" label="skills" title={<>Skills & <Accent>tools</Accent></>} />
export default function SectionHeading({ index, label, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-12 sm:mb-16"
    >
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span className="text-faint">№ {index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
        <span>{label}</span>
      </p>
      <h2 className="mt-5 text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-fg sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </motion.div>
  );
}
