import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';
import { useMotionValue, useMotionTemplate, motion } from 'framer-motion';

export default function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const ProjectIcon = Icons[project.icon] || Icons.FolderCode;
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handlePointerMove(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - bounds.left);
    mouseY.set(event.clientY - bounds.top);
  }

  const spotlightBackground = useMotionTemplate`
    radial-gradient(
      350px circle at ${mouseX}px ${mouseY}px,
      rgba(139, 92, 246, 0.16),
      transparent 80%
    )
  `;

  return (
    <article
      onPointerMove={handlePointerMove}
      className="group relative isolate overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-purple-500/40"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: spotlightBackground,
        }}
      />

      <Link to={`/projects/${project.id}`} className="block">
        <div className="relative flex h-48 items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-purple-950/50 to-black">
          {project.image && !imageFailed ? (
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <ProjectIcon size={64} className="text-purple-400" />
          )}

          {project.featured && (
            <span className="absolute left-4 top-4 rounded-full bg-purple-500/20 px-3 py-1 text-xs text-purple-300">
              Featured
            </span>
          )}
        </div>
      </Link>

      <div className="p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-xs text-purple-400">
            {project.category}
          </span>
          <span className="rounded-full border border-white/10 px-2 py-1 text-xs text-zinc-400">
            {project.status}
          </span>
        </div>

        <h2 className="text-xl font-semibold text-white">
          <Link to={`/projects/${project.id}`} className="hover:text-purple-400">
            {project.title}
          </Link>
        </h2>

        <p className="mt-1 text-sm text-zinc-400">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm leading-6 text-zinc-400">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-lg bg-white/5 px-3 py-1 text-xs text-zinc-300">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300"
          >
            View project <ArrowUpRight size={16} />
          </Link>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-zinc-400 hover:text-white"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
