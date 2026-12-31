import { useState } from "react";
import { User } from "lucide-react";

export default function HeroPhoto() {
  const [error, setError] = useState(false);

  return (
    <div className="hero-photo-container">
      <div aria-hidden="true" className="hero-photo-glow" />

      <div className="hero-photo-frame">
        {error ? (
          <User size={120} color="#A78BFA" aria-hidden="true" />
        ) : (
          <img
            src="/images/profile.webp"
            alt="Mukesh"
            onError={() => setError(true)}
          />
        )}
      </div>
    </div>
  );
}
