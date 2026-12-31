export default function PageLoader() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-purple-500 border-t-transparent motion-reduce:animate-none" />
    </div>
  );
}
