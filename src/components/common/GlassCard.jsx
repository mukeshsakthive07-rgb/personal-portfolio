export default function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-card border border-border bg-card/70 p-6 backdrop-blur-xl transition duration-300 hover:border-primary/60 ${className}`}
    >
      {children}
    </div>
  );
}
