import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ArrowLeft, ExternalLink, CheckCircle2 } from 'lucide-react';
import projects from '../data/projects.json';
import SEO from '../components/seo/SEO';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);
  const [failedImage, setFailedImage] = useState('');

  if (!project) {
    return (
      <section className="mx-auto max-w-5xl px-6 py-20">
        <SEO title="Project Not Found" noindex={true} path={`/projects/${id}`} />
        <h1 className="text-3xl font-bold text-white">Project not found</h1>
        <Link to="/projects" className="mt-5 inline-block text-purple-400">
          Back to projects
        </Link>
      </section>
    );
  }

  const ProjectIcon = Icons[project.icon] || Icons.FolderCode;

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <SEO
        title={project.title}
        description={project.description}
        path={`/projects/${project.id}`}
      />
      <Link to="/projects" className="inline-flex items-center gap-2 text-zinc-400 hover:text-purple-400">
        <ArrowLeft size={18} /> Back to projects
      </Link>

      <div className="mt-8">
        <p className="text-purple-400">{project.category} · {project.status}</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-zinc-400">
          {project.overview}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-white hover:border-purple-500">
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
            GitHub
          </a>
        )}

        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-white hover:bg-purple-500">
            <ExternalLink size={20} /> Live Demo
          </a>
        )}
      </div>

      <div className="mt-10 flex h-64 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-purple-950/50 to-black md:h-96">
        {project.image && failedImage !== project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            onError={() => setFailedImage(project.image)}
            className="h-full w-full object-contain"
          />
        ) : (
          <ProjectIcon size={90} className="text-purple-400" />
        )}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 p-6">
          <h2 className="text-xl font-semibold text-white">Problem</h2>
          <p className="mt-3 leading-7 text-zinc-400">{project.problem}</p>
        </article>

        <article className="rounded-2xl border border-white/10 p-6">
          <h2 className="text-xl font-semibold text-white">Solution</h2>
          <p className="mt-3 leading-7 text-zinc-400">{project.solution}</p>
        </article>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-white">Key Features</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-zinc-300">
              <CheckCircle2 size={20} className="shrink-0 text-purple-400" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-white">Technologies Used</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {project.technologies.map((technology) => (
            <span key={technology} className="rounded-xl border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-12 space-y-8">
        <div>
          <h2 className="text-2xl font-semibold text-white">Challenges</h2>
          <p className="mt-3 leading-7 text-zinc-400">{project.challenges}</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">Future Improvements</h2>
          <p className="mt-3 leading-7 text-zinc-400">{project.future}</p>
        </div>
      </div>
    </section>
  );
}
