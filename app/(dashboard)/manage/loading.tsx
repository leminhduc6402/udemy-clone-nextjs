export default function ManageLoading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-56 animate-pulse rounded-md bg-muted" />
      <div className="space-y-3 rounded-xl border p-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-12 w-full animate-pulse rounded-md bg-muted"
          />
        ))}
      </div>
    </div>
  );
}
