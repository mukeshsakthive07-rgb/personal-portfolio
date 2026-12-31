import {
  Trophy,
  ExternalLink,
  CalendarDays,
} from "lucide-react";

export default function AchievementCard({ achievement }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-purple-500/40">
      {achievement.image ? (
        <img
          src={achievement.image}
          alt={achievement.title}
          className="mb-5 h-44 w-full rounded-xl object-cover"
        />
      ) : (
        <div className="mb-5 flex h-44 items-center justify-center rounded-xl bg-gradient-to-br from-purple-950/60 to-black">
          <Trophy size={56} className="text-purple-400" />
        </div>
      )}

      <span className="text-sm text-purple-400">
        {achievement.category}
      </span>

      <h2 className="mt-2 text-xl font-semibold text-white">
        {achievement.title}
      </h2>

      <p className="mt-2 text-zinc-400">
        {achievement.organization}
      </p>

      {achievement.date && (
        <p className="mt-3 flex items-center gap-2 text-sm text-zinc-500">
          <CalendarDays size={16} />
          {achievement.date}
        </p>
      )}

      <p className="mt-4 text-sm leading-6 text-zinc-400">
        {achievement.description}
      </p>

      {achievement.link && (
        <a
          href={achievement.link}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300"
        >
          View details
          <ExternalLink size={16} />
        </a>
      )}
    </article>
  );
}
