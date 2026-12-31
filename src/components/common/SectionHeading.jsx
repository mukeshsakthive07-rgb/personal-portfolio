export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}) {
  return (
    <div className={`mb-10 ${align === 'center' ? 'text-center' : 'text-left'}`}>

      {eyebrow && (
        <p className="mb-3 text-sm uppercase tracking-widest text-secondary">
          {eyebrow}
        </p>
      )}

      <h2 className="font-heading text-3xl font-bold md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-text-secondary">
          {description}
        </p>
      )}

    </div>
  );
}
