import EducationCard from './EducationCard';

export default function EducationTimeline({ education }) {
  return (
    <div className="relative space-y-8 border-l border-primary/30 pl-8">
      {education.map((item) => (
        <div key={item.id} className="relative">
          <span aria-hidden="true" className="absolute -left-[39px] top-7 h-3 w-3 rounded-full border-2 border-primary bg-background" />
          <EducationCard education={item} />
        </div>
      ))}
    </div>
  );
}
