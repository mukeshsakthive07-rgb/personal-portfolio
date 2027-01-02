import { Link } from 'react-router-dom';
import { Brain, Cpu, Code2, ArrowRight, Sparkles, Compass } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCounter from '../components/common/AnimatedCounter';
import ScrollReveal from '../components/effects/ScrollReveal';
import SEO from '../components/seo/SEO';
import StructuredData from '../components/seo/StructuredData';
import OptimizedImage from '../components/common/OptimizedImage';
import profile from '../data/profile.json';
import projects from '../data/projects.json';
import skills from '../data/skills.json';
import experiences from '../data/experience.json';
import certificates from '../data/certifications.json';
import contact from '../data/contact.json';

const interests = [
  {
    title: 'Artificial Intelligence',
    description: 'Exploring machine learning and intelligent applications.',
    icon: Brain,
  },
  {
    title: 'Electronics',
    description: 'Learning electronic systems and hardware integration.',
    icon: Cpu,
  },
  {
    title: 'Software Development',
    description: 'Building practical software and automation tools.',
    icon: Code2,
  },
];

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <SEO path="/" />
      <StructuredData />

      {/* 400 KM · Orbit */}
      <div id="home-hero">
        <HeroSection />
      </div>

      {/* 80 KM · Stratosphere */}
      <section id="introduction" className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-20">
        <ScrollReveal>
          <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: 'Projects', value: projects.length },
              { label: 'Skill Categories', value: skills.length },
              { label: 'Certifications', value: certificates.length },
            ].map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-white/10 bg-[#09090B]/72 p-6 text-center backdrop-blur-xl"
              >
                <p className="text-4xl font-bold text-purple-400">
                  <AnimatedCounter value={item.value} />
                </p>
                <p className="mt-2 text-sm text-zinc-400">{item.label}</p>
              </article>
            ))}
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#09090B]/72 p-8 backdrop-blur-xl md:p-10">
            <SectionHeading
              eyebrow="80 KM · Introduction"
              title="About My Engineering Path"
              description={profile.biography[0]}
            />
            <p className="max-w-3xl leading-relaxed text-zinc-300">
              {profile.biography[1]}
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-purple-300 hover:text-purple-200"
            >
              Read full profile <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* 12 KM · Troposphere */}
      <section id="technology" className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-20">
        <ScrollReveal>
          <SectionHeading
            eyebrow="12 KM · Technology"
            title="What I Explore"
            description="Building knowledge through learning and practical development."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {interests.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-card border border-white/10 bg-[#09090B]/72 p-6 backdrop-blur-xl transition duration-300 hover:border-purple-400/50"
              >
                <Icon className="mb-5 text-purple-400" size={32} aria-hidden="true" />
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-300">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 4.0 KM · Alpine Peaks */}
      <section id="projects" className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-20">
        <ScrollReveal>
          <SectionHeading
            eyebrow="4.0 KM · Alpine Peaks"
            title="Featured Projects"
            description="Selected builds across AI agents, macOS interfaces, and computer vision."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#09090B]/72 backdrop-blur-xl transition hover:-translate-y-1 hover:border-purple-400/50"
              >
                <div className="aspect-video overflow-hidden border-b border-white/10 bg-black/40">
                  <OptimizedImage
                    src={project.image}
                    alt={`Preview of ${project.title}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-purple-300">{project.category}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white group-hover:text-purple-300">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-purple-300 hover:text-purple-200"
            >
              Explore all {projects.length} projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* 1.2 KM · Valleys */}
      <section id="journey" className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-20">
        <ScrollReveal>
          <SectionHeading
            eyebrow="1.2 KM · Valleys"
            title="Academic & Project Journey"
            description="Continuous hands-on learning across engineering fundamentals and software craft."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="rounded-3xl border border-white/10 bg-[#09090B]/72 p-6 backdrop-blur-xl"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-purple-300">
                  {exp.type}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">{exp.role}</h3>
                <p className="mt-1 text-sm text-zinc-400">{exp.organization}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {exp.description}
                </p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 120 M · Forest */}
      <section id="vision" className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-20">
        <ScrollReveal>
          <div className="rounded-3xl border border-white/10 bg-[#09090B]/72 p-8 backdrop-blur-xl md:p-10">
            <div className="flex items-center gap-3 text-purple-300">
              <Compass size={22} aria-hidden="true" />
              <span className="text-sm font-medium uppercase tracking-widest">
                120 M · Vision & Principles
              </span>
            </div>
            <h2 className="mt-4 font-heading text-3xl font-bold text-white">
              Career Objective
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-300">
              {profile.career_objective}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* 0 M · Ground */}
      <section id="final-cta" className="mx-auto max-w-7xl px-6 py-24">
        <ScrollReveal>
          <div className="rounded-3xl border border-purple-500/30 bg-[#09090B]/72 p-10 text-center backdrop-blur-xl">
            <Sparkles size={28} className="mx-auto text-purple-400" aria-hidden="true" />
            <h2 className="mt-4 font-heading text-3xl font-bold text-white md:text-4xl">
              Let&apos;s Build Something Meaningful
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-300">
              {contact.availability}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-button bg-purple-600 px-6 py-3 font-medium text-white transition hover:bg-purple-500"
              >
                Get in Touch <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-button border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:border-purple-400"
              >
                View Resume
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
