export function SkeletonCard() {
  return (
    <div className="bg-card rounded-2xl p-4 animate-pulse-slow" style={{ boxShadow: "var(--shadow-card)" }}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-muted" />
        <div className="flex-1 space-y-2">
          <div className="h-3 bg-muted rounded-full w-1/3" />
          <div className="h-4 bg-muted rounded-full w-2/3" />
        </div>
        <div className="w-16 h-5 bg-muted rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2 animate-pulse-slow">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-muted rounded-full"
          style={{ width: `${60 + Math.random() * 30}%` }}
        />
      ))}
    </div>
  );
}

export function SkeletonProgressCard() {
  return (
    <div className="bg-card rounded-2xl p-5 animate-pulse-slow" style={{ boxShadow: "var(--shadow-card)" }}>
      <div className="h-4 bg-muted rounded-full w-1/3 mb-3" />
      <div className="h-3 bg-muted rounded-full w-full mb-2" />
      <div className="h-3 bg-muted rounded-full w-1/4 ml-auto" />
    </div>
  );
}
