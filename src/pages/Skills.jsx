import { motion, useReducedMotion } from 'framer-motion';
import skills from '../data/skills.json';
import SkillCard from '../components/skills/SkillCard';
import SectionHeading from '../components/common/SectionHeading';
import SEO from '../components/seo/SEO';

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SEO
        title="Technical Skills"
        description="Explore Mukesh's technical skills across programming, web development, AI, machine learning, electronics and developer tools."
        path="/skills"
      />
      <SectionHeading
        eyebrow="My Expertise"
        title="Technical Skills"
        description="Technologies and tools I am learning and applying through academic and personal projects."
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {skills.map((category) => (
          <SkillCard key={category.id} category={category} />
        ))}
      </motion.div>

      <p className="mt-8 text-sm text-zinc-500">
        Skill labels describe my current learning and project practice, not professional proficiency levels.
      </p>
    </section>
  );
}
