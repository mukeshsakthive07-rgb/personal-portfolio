import { GraduationCap, CalendarDays, MapPin } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function EducationCard({ education }) {
  const hasDates = education.start_year || education.end_year;

  return (
    <GlassCard className="relative">

      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <GraduationCap size={28} />
      </div>

      <h3 className="font-heading text-2xl font-bold">
        {education.degree}
      </h3>

      {education.department && (
        <p className="mt-2 text-lg text-secondary">
          {education.department}
        </p>
      )}

      {education.institution_name && (
        <p className="mt-3 font-medium text-white">
          {education.institution_name}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-5 text-sm text-text-secondary">

        {hasDates && (
          <div className="flex items-center gap-2">
            <CalendarDays size={16} />
            {education.start_year || 'Not specified'} – {education.end_year || 'Not specified'}
          </div>
        )}

        {education.location && (
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            {education.location}
          </div>
        )}

      </div>

      {education.grade && (
        <p className="mt-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm text-secondary">
          Grade: {education.grade}
        </p>
      )}

      {education.description && (
        <p className="mt-5 leading-relaxed text-text-secondary">
          {education.description}
        </p>
      )}

      {education.coursework.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {education.coursework.map((course) => (
            <span
              key={course}
              className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
            >
              {course}
            </span>
          ))}
        </div>
      )}

    </GlassCard>
  );
}
