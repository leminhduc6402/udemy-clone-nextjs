export default function ManageCoursesLoading() {
  return (
    <div className="space-y-10">
      <div className="bg-muted h-9 w-56 animate-pulse rounded-md" />
      <div className="border-border overflow-hidden rounded-xl border">
        <div className="border-border bg-muted/40 grid grid-cols-4 gap-4 border-b px-4 py-3">
          <div className="bg-muted h-4 w-24 animate-pulse rounded" />
          <div className="bg-muted h-4 w-16 animate-pulse rounded" />
          <div className="bg-muted h-4 w-24 animate-pulse rounded" />
          <div className="bg-muted h-4 w-20 animate-pulse rounded" />
        </div>
        <div className="divide-border divide-y">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-4 items-center gap-4 px-4 py-4"
            >
              <div className="flex items-center gap-3">
                <div className="bg-muted size-20 shrink-0 animate-pulse rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="bg-muted h-4 w-40 animate-pulse rounded" />
                  <div className="bg-muted h-3 w-28 animate-pulse rounded" />
                </div>
              </div>
              <div className="bg-muted h-5 w-24 animate-pulse rounded" />
              <div className="bg-muted h-6 w-20 animate-pulse rounded-md" />
              <div className="flex items-center gap-3">
                <div className="bg-muted size-8 animate-pulse rounded-md" />
                <div className="bg-muted size-8 animate-pulse rounded-md" />
                <div className="bg-muted size-8 animate-pulse rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
