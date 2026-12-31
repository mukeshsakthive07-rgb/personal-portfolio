import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search } from 'lucide-react';
import projects from '../data/projects.json';
import ProjectCard from '../components/projects/ProjectCard';
import SectionHeading from '../components/common/SectionHeading';
import SEO from '../components/seo/SEO';

export default function Projects() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const reduceMotion = useReducedMotion();

  const categories = useMemo(() => [
    'All',
    ...new Set(projects.map((project) => project.category))
  ], []);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const searchable = [
        project.title,
        project.subtitle,
        project.description,
        project.category,
        ...project.technologies
      ].join(' ').toLowerCase();

      return (
        (category === 'All' || project.category === category) &&
        searchable.includes(query)
      );
    });
  }, [search, category]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SEO
        title="Projects"
        description="Explore Mukesh's engineering, AI, machine learning, computer vision and software development projects."
        path="/projects"
      />
      <SectionHeading
        eyebrow="My Work"
        title="Projects"
        description="A collection of experiments and projects exploring AI, software, electronics and intelligent interfaces."
      />

      <div className="mt-10 flex flex-col gap-5">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <Search size={20} className="text-zinc-400" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects or technologies..."
            aria-label="Search projects"
            className="w-full bg-transparent text-white outline-none placeholder:text-zinc-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                category === item
                  ? 'border-purple-500 bg-purple-500 text-white'
                  : 'border-white/10 text-zinc-400 hover:border-purple-500/50 hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-zinc-500" aria-live="polite">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      {filteredProjects.length > 0 ? (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      ) : (
        <div className="mt-6 rounded-2xl border border-white/10 p-10 text-center">
          <p className="text-zinc-400">No matching projects found.</p>
          <button
            type="button"
            onClick={() => { setSearch(''); setCategory('All'); }}
            className="mt-4 text-purple-400 hover:text-purple-300"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
