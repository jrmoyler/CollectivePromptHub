export function SkeletonCard() {
  return (
    <div className="card p-5 space-y-3" aria-hidden="true">
      <div className="flex items-start justify-between gap-3">
        <div className="skeleton h-5 w-3/4 rounded" />
        <div className="skeleton h-5 w-16 rounded-full" />
      </div>
      <div className="space-y-1.5">
        <div className="skeleton h-3.5 w-full rounded" />
        <div className="skeleton h-3.5 w-5/6 rounded" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton h-5 w-16 rounded-md" />
        <div className="skeleton h-5 w-20 rounded-md" />
        <div className="skeleton h-5 w-14 rounded-md" />
      </div>
      <div className="flex items-center justify-between pt-1 border-t border-surface-border">
        <div className="skeleton h-4 w-24 rounded" />
        <div className="skeleton h-4 w-16 rounded" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
