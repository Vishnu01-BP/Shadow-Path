import { cn } from "@/lib/utils";

interface ShimmerProps {
  className?: string;
}

export function Shimmer({ className }: ShimmerProps) {
  return (
    <div
      className={cn(
        "bg-gradient-to-r from-muted via-muted/30 to-muted bg-[length:200%_100%] animate-shimmer",
        className
      )}
    />
  );
}

// Specific shimmer components for common patterns
export function ShimmerText({ className, lines = 1 }: { className?: string; lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Shimmer
          key={i}
          className={cn(
            "h-4 rounded",
            i === lines - 1 && lines > 1 ? "w-3/4" : "w-full",
            className
          )}
        />
      ))}
    </div>
  );
}

export function ShimmerCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-lg border bg-card p-6 space-y-4", className)}>
      <div className="flex items-center space-x-3">
        <Shimmer className="h-5 w-5 rounded" />
        <Shimmer className="h-6 w-32 rounded" />
      </div>
      <div className="space-y-3">
        <ShimmerText lines={3} />
      </div>
    </div>
  );
}

export function ShimmerButton({ className }: { className?: string }) {
  return (
    <Shimmer className={cn("h-10 w-24 rounded-md", className)} />
  );
}

export function ShimmerBadge({ className }: { className?: string }) {
  return (
    <Shimmer className={cn("h-6 w-16 rounded-full", className)} />
  );
}

export function ShimmerAvatar({ className }: { className?: string }) {
  return (
    <Shimmer className={cn("h-10 w-10 rounded-full", className)} />
  );
}

export function ShimmerProgress({ className }: { className?: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between">
        <Shimmer className="h-4 w-20 rounded" />
        <Shimmer className="h-4 w-8 rounded" />
      </div>
      <Shimmer className={cn("h-2 w-full rounded-full", className)} />
    </div>
  );
}

// Dashboard specific shimmer components
export function ShimmerStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="rounded-lg border bg-card p-6 space-y-2">
          <div className="flex items-center justify-between">
            <Shimmer className="h-4 w-20 rounded" />
            <Shimmer className="h-4 w-4 rounded" />
          </div>
          <Shimmer className="h-8 w-16 rounded" />
          <Shimmer className="h-3 w-24 rounded" />
        </div>
      ))}
    </div>
  );
}

export function ShimmerJournalEntry() {
  return (
    <div className="border-l-4 border-muted pl-4 py-2 space-y-2">
      <div className="flex items-center justify-between">
        <ShimmerBadge />
        <Shimmer className="h-3 w-16 rounded" />
      </div>
      <ShimmerText lines={2} className="text-sm" />
    </div>
  );
}

export function ShimmerAssessment() {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <Shimmer className="h-5 w-5 rounded" />
        <Shimmer className="h-6 w-40 rounded" />
      </div>
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center justify-between p-4 rounded-lg border">
            <div className="flex items-center space-x-3">
              <Shimmer className="h-4 w-4 rounded" />
              <Shimmer className="h-4 w-32 rounded" />
            </div>
            <Shimmer className="h-4 w-16 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShimmerInsights() {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="rounded-lg border p-4 space-y-3">
          <div className="flex items-center space-x-3">
            <Shimmer className="h-5 w-5 rounded" />
            <Shimmer className="h-6 w-32 rounded" />
          </div>
          <div className="space-y-2">
            <ShimmerText lines={3} />
          </div>
        </div>
      ))}
    </div>
  );
}