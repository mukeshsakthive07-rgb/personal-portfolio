import { Trophy } from "lucide-react";
import achievements from "../data/achievements.json";
import SectionHeading from "../components/common/SectionHeading";
import AchievementCard from "../components/achievements/AchievementCard";
import SEO from "../components/seo/SEO";

export default function Achievements() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SEO
        title="Achievements"
        description="Explore Mukesh's competitions, milestones and engineering achievements."
        path="/achievements"
      />
      <SectionHeading
        eyebrow="Milestones"
        title="Achievements"
        description="A collection of competitions, events and milestones from my engineering and technology journey."
      />

      {achievements.length ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-white/10 p-12 text-center">
          <Trophy
            size={48}
            className="mx-auto text-purple-400"
          />

          <h2 className="mt-4 text-xl font-semibold text-white">
            More milestones ahead
          </h2>

          <p className="mt-2 text-zinc-400">
            Completed achievements will be showcased here.
          </p>
        </div>
      )}
    </section>
  );
}
