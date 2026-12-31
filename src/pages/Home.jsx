import { Brain, Cpu, Code2 } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import projects from '../data/projects.json';
import skills from '../data/skills.json';
import certificates from '../data/certifications.json';
import AnimatedCounter from '../components/common/AnimatedCounter';
import ScrollReveal from '../components/effects/ScrollReveal';
import SEO from '../components/seo/SEO';
import StructuredData from '../components/seo/StructuredData';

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
  return (
    <>
      <SEO path="/" />
      <StructuredData />
      <HeroSection />

      <ScrollReveal className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              label: 'Projects',
              value: projects.length,
            },
            {
              label: 'Skill Categories',
              value: skills.length,
            },
            {
              label: 'Certifications',
              value: certificates.length,
            },
          ].map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center"
            >
              <p className="text-4xl font-bold text-purple-400">
                <AnimatedCounter value={item.value} />
              </p>

              <p className="mt-2 text-sm text-zinc-400">
                {item.label}
              </p>
            </article>
          ))}
        </div>
      </ScrollReveal>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="My Focus"
          title="What I Explore"
          description="Building knowledge through learning and practical development."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {interests.map(({ title, description, icon: Icon }) => (
            <GlassCard key={title}>
              <Icon className="mb-5 text-primary" size={32} />
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-text-secondary">
                {description}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>
    </>
  );
}
