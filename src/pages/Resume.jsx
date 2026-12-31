import { Link } from "react-router-dom";
import {
  Download,
  ArrowUpRight,
  Mail,
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  FolderCode,
  Target
} from "lucide-react";

import contact from "../data/contact.json";
import skills from "../data/skills.json";
import projects from "../data/projects.json";
import experiences from "../data/experience.json";
import SEO from "../components/seo/SEO";

function ResumeSection({ icon: Icon, title, children }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
          <Icon size={22} />
        </div>

        <h2 className="text-xl font-semibold text-white">
          {title}
        </h2>
      </div>

      {children}
    </section>
  );
}

export default function Resume() {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 4);

  const resumeSkills = [
    ...new Set(
      skills.flatMap((category) =>
        category.skills.map((skill) => skill.name)
      )
    ),
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SEO
        title="Resume"
        description="View Mukesh's education, technical skills, selected projects and experience."
        path="/resume"
      />
      <div className="overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-950/30 to-[#09090B] p-8 md:p-12">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-purple-400">
          Professional Resume
        </p>

        <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">
          {contact.name}
        </h1>

        <p className="mt-3 text-lg text-purple-300">
          {contact.role}
        </p>

        <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
          {contact.headline}
        </p>

        <p className="mt-4 text-sm text-zinc-400">
          {contact.location}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {contact.resume.available ? (
            <a
              href={contact.resume.file}
              download={contact.resume.fileName}
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-purple-500"
            >
              <Download size={18} />
              Download Resume
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-zinc-500">
              <Download size={18} />
              PDF Resume Coming Soon
            </span>
          )}

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-white transition hover:border-purple-500"
          >
            <Mail size={18} />
            Contact Me
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <ResumeSection
          icon={GraduationCap}
          title="Education"
        >
          <div className="space-y-6">
            {contact.education.map((item) => (
              <div key={item.institution}>
                <h3 className="font-semibold text-white">
                  {item.institution}
                </h3>

                <p className="mt-2 text-sm text-purple-400">
                  {item.degree} — {item.field}
                </p>

                {item.period && (
                  <p className="mt-2 text-sm text-zinc-400">
                    {item.period}
                  </p>
                )}

                {item.grade && (
                  <p className="mt-1 text-sm text-zinc-400">
                    {item.grade}
                  </p>
                )}
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection
          icon={Target}
          title="Areas of Interest"
        >
          <div className="flex flex-wrap gap-2">
            {contact.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-2 text-sm text-purple-300"
              >
                {interest}
              </span>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection
          icon={Code2}
          title="Technical Skills"
        >
          <div className="flex flex-wrap gap-2">
            {resumeSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-white/5 px-3 py-2 text-sm text-zinc-300"
              >
                {skill}
              </span>
            ))}
          </div>

          <Link
            to="/skills"
            className="mt-5 inline-flex items-center gap-1 text-sm text-purple-400"
          >
            View all skills
            <ArrowUpRight size={15} />
          </Link>
        </ResumeSection>

        <ResumeSection
          icon={BriefcaseBusiness}
          title="Experience"
        >
          <div className="space-y-6">
            {experiences.map((experience) => (
              <div key={experience.id}>
                <h3 className="font-semibold text-white">
                  {experience.role}
                </h3>

                <p className="mt-1 text-sm text-purple-400">
                  {experience.organization}
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {experience.description}
                </p>
              </div>
            ))}
          </div>
        </ResumeSection>
      </div>

      <div className="mt-6">
        <ResumeSection
          icon={FolderCode}
          title="Selected Projects"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group rounded-2xl border border-white/10 bg-black/20 p-5 transition hover:border-purple-500/50"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-white">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={18}
                    className="text-purple-400"
                  />
                </div>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-purple-500/10 px-2 py-1 text-xs text-purple-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </ResumeSection>
      </div>

      <div className="mt-8 rounded-3xl border border-purple-500/20 bg-purple-500/5 p-8 text-center">
        <h2 className="text-2xl font-semibold text-white">
          Let's build something meaningful.
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-zinc-400">
          {contact.availability}
        </p>

        <Link
          to="/contact"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-purple-500"
        >
          Get in Touch
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
