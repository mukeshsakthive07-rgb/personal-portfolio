import { UserRound, MapPin, Mail } from 'lucide-react';
import GlassCard from './GlassCard';

export default function ProfileCard({ profile }) {
  return (
    <GlassCard className="flex flex-col items-center text-center">

      <div className="flex h-48 w-48 items-center justify-center overflow-hidden rounded-3xl border border-primary/30 bg-surface">
        {profile.profile_image ? (
          <img
            src={profile.profile_image}
            alt={`${profile.full_name} professional portrait`}
            className="h-full w-full object-cover"
            onError={(event) => { event.currentTarget.style.display = 'none'; }}
          />
        ) : (
          <UserRound size={80} strokeWidth={1} className="text-primary" />
        )}
      </div>

      <h2 className="mt-6 font-heading text-3xl font-bold">
        {profile.full_name}
      </h2>

      <p className="mt-2 text-secondary">
        {profile.professional_title}
      </p>

      <div className="mt-6 flex flex-col gap-3 text-sm text-text-secondary">

        {profile.location && (
          <div className="flex items-center justify-center gap-2">
            <MapPin size={16} />
            {profile.location}
          </div>
        )}

        {profile.professional_email && (
          <a
            href={`mailto:${profile.professional_email}`}
            className="flex items-center justify-center gap-2 hover:text-primary"
          >
            <Mail size={16} />
            {profile.professional_email}
          </a>
        )}

      </div>

      {profile.languages.length > 0 && (
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {profile.languages.map((language) => (
            <span
              key={language}
              className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
            >
              {language}
            </span>
          ))}
        </div>
      )}

    </GlassCard>
  );
}
