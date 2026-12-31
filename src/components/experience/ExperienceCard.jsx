import { BriefcaseBusiness, MapPin } from "lucide-react";

export default function ExperienceCard({ experience }) {
  const dateRange = [
    experience.startDate,
    experience.current ? "Present" : experience.endDate,
  ]
    .filter(Boolean)
    .join(" – ");

  return (
    <article className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-purple-500/40 md:p-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
            <BriefcaseBusiness size={24} />
          </div>

          <div>
            <span className="text-sm text-purple-400">
              {experience.type}
            </span>

            <h3 className="mt-1 text-xl font-semibold text-white">
              {experience.role}
            </h3>

            <p className="mt-1 text-zinc-400">
              {experience.organization}
            </p>
          </div>
        </div>

        {dateRange && (
          <span className="h-fit rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-400">
            {dateRange}
          </span>
        )}
      </div>

      {experience.location && (
        <p className="mt-4 flex items-center gap-2 text-sm text-zinc-500">
          <MapPin size={15} />
          {experience.location}
        </p>
      )}

      <p className="mt-5 leading-7 text-zinc-400">
        {experience.description}
      </p>

      <ul className="mt-5 space-y-3">
        {experience.responsibilities.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-sm text-zinc-300"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2">
        {experience.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-300"
          >
            {technology}
          </span>
        ))}
      </div>
    </article>
  );
}
