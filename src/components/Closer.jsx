import { MotionConfig } from "framer-motion";
import LightLine from "../utils/LightLine";
import { Accent } from "./SectionHeading";
import { personalInfo } from "../data/personalInfo";

export default function Closer() {
  const { contact } = personalInfo;

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-[80vh] items-center border-t border-line px-4 py-24 sm:px-6">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="text-[clamp(2.75rem,9vw,7rem)] font-bold leading-[1.02] tracking-[-0.04em] text-fg">
            <LightLine>{contact.headline[0]}</LightLine>
            <LightLine>
              {contact.headline[1]} <Accent>{contact.headlineAccent}</Accent>
            </LightLine>
          </h2>
        </div>
      </section>
    </MotionConfig>
  );
}
