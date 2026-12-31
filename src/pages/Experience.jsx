import { motion, useReducedMotion } from "framer-motion";
import experiences from "../data/experience.json";
import SectionHeading from "../components/common/SectionHeading";
import ExperienceTimeline from "../components/experience/ExperienceTimeline";
import SEO from "../components/seo/SEO";

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <SEO
        title="Experience"
        description="Explore Mukesh's academic and independent project development experience across AI, electronics and software."
        path="/experience"
      />
      <SectionHeading
        eyebrow="My Journey"
        title="Experience"
        description="Academic learning, independent development and practical exploration across technology and engineering."
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-12"
      >
        <ExperienceTimeline experiences={experiences} />
      </motion.div>
    </section>
  );
}
