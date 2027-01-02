import HeadTrackCanvas from "./HeadTrackCanvas";

export default function HeroPhoto() {
  return (
    <div className="hero-photo-container">
      <div aria-hidden="true" className="hero-photo-glow" />

      <div className="hero-photo-frame">
        <HeadTrackCanvas
          alt="Mukesh portrait"
          zoom={1}
          fallbackSrc="/images/profile.webp"
        />
      </div>
    </div>
  );
}
