export default function LessonLoading() {
  return (
    <div className="grid min-h-screen items-start gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-4">
        <div className="bg-muted aspect-video w-full animate-pulse rounded-xl" />
        <div className="bg-muted h-8 w-2/3 animate-pulse rounded-md" />
        <div className="bg-muted h-4 w-full animate-pulse rounded-md" />
        <div className="bg-muted h-4 w-5/6 animate-pulse rounded-md" />
      </div>
      <div className="space-y-3 rounded-xl border p-4">
        <div className="bg-muted h-6 w-1/2 animate-pulse rounded-md" />
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="bg-muted h-12 w-full animate-pulse rounded-lg"
          />
        ))}
      </div>
    </div>
  );
}
