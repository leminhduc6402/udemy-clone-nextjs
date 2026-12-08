export default function CourseUpdateLoading() {
  return (
    <div className="space-y-8">
      <div className="h-8 w-56 animate-pulse rounded-md bg-muted" />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-4 w-32 animate-pulse rounded bg-muted" />
            <div className="h-9 w-full animate-pulse rounded-md bg-muted" />
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <div className="h-4 w-36 animate-pulse rounded bg-muted" />
        <div className="h-28 w-full animate-pulse rounded-md bg-muted" />
      </div>
      <div className="h-9 w-36 animate-pulse rounded-md bg-muted" />
    </div>
  );
}
