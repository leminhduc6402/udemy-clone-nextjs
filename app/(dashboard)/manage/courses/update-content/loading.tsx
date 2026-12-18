export default function CourseUpdateContentLoading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-72 animate-pulse rounded-md bg-muted" />
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-16 w-full animate-pulse rounded-lg bg-muted"
          />
        ))}
      </div>
      <div className="h-9 w-36 animate-pulse rounded-md bg-muted" />
    </div>
  );
}
