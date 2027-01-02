import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import skills from '../data/skills.json';
import SkillCard from '../components/skills/SkillCard';
import SectionHeading from '../components/common/SectionHeading';
import SEO from '../components/seo/SEO';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const reduceMotion = useReducedMotion();

  const categoryTitles = ['All', ...skills.map((category) => category.title)];
  const visibleCategories =
    selectedCategory === 'All'
      ? skills
      : skills.filter((category) => category.title === selectedCategory);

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

      <div className="mt-8 flex flex-wrap gap-2">
        {categoryTitles.map((title) => (
          <button
            key={title}
            type="button"
            aria-pressed={selectedCategory === title}
            onClick={() => setSelectedCategory(title)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              selectedCategory === title
                ? 'border-purple-500 bg-purple-600 text-white'
                : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-purple-500/50 hover:text-white'
            }`}
          >
            {title}
          </button>
        ))}
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {visibleCategories.map((category) => (
          <SkillCard key={category.id} category={category} />
        ))}
      </motion.div>

      <p className="mt-8 text-sm text-zinc-400">
        Skill labels describe my current learning and project practice, not professional proficiency levels.
      </p>
    </section>
  );
}
