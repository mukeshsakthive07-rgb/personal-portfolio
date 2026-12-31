import { Brain, Cpu, Code2 } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';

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
      <HeroSection />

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
