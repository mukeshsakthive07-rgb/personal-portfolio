import ExperienceCard from "./ExperienceCard";

export default function ExperienceTimeline({ experiences }) {
  if (!experiences.length) {
    return (
      <p className="text-zinc-400">
        Experience information will be added soon.
      </p>
    );
  }

  return (
    <div className="relative space-y-8 border-l border-purple-500/30 pl-8">
      {experiences.map((experience) => (
        <div key={experience.id} className="relative">
          <span className="absolute -left-[39px] top-8 h-3 w-3 rounded-full border-2 border-purple-400 bg-[#09090B]" />

          <ExperienceCard experience={experience} />
        </div>
      ))}
    </div>
  );
}
