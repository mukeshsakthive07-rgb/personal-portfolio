import profile from '../data/profile.json';
import ProfileCard from '../components/common/ProfileCard';
import InterestCard from '../components/common/InterestCard';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import SEO from '../components/seo/SEO';

export default function About() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SEO
        title="About Me"
        description="Learn about Mukesh, his engineering education, interests, technical journey and career goals."
        path="/about"
      />

      <SectionHeading
        eyebrow="Introduction"
        title="About Me"
        description="Learning, building and growing through engineering."
      />

      <div className="grid items-start gap-8 lg:grid-cols-[360px_1fr]">

        <ProfileCard profile={profile} />

        <div className="space-y-6">

          <GlassCard>
            <h2 className="font-heading text-2xl font-bold">
              My Journey
            </h2>

            {profile.biography.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-text-secondary">
                {paragraph}
              </p>
            ))}
          </GlassCard>

          <GlassCard>
            <h2 className="font-heading text-2xl font-bold">
              Career Objective
            </h2>

            <p className="mt-4 leading-relaxed text-text-secondary">
              {profile.career_objective}
            </p>
          </GlassCard>

        </div>
      </div>

      <div className="mt-24">
        <SectionHeading
          eyebrow="Technical Interests"
          title="What I Love Exploring"
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {profile.interests.map((interest) => (
            <InterestCard key={interest.id} interest={interest} />
          ))}
        </div>
      </div>

      <div className="mt-24">
        <SectionHeading
          eyebrow="My Principles"
          title="What Drives Me"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {profile.values.map((value) => (
            <GlassCard key={value.title}>
              <h3 className="text-xl font-semibold">
                {value.title}
              </h3>

              <p className="mt-3 leading-relaxed text-text-secondary">
                {value.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>

    </section>
  );
}
