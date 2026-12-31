import { useState } from "react";

export default function OptimizedImage({
  src,
  alt,
  className = "",
  priority = false,
  fallback
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      fallback || (
        <div
          role="img"
          aria-label={alt}
          className={`flex items-center justify-center bg-zinc-900 text-zinc-500 ${className}`}
        >
          Image unavailable
        </div>
      )
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
