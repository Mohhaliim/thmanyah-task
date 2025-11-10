export default function LoadingState() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="glass-morphism border border-border rounded-2xl overflow-hidden animate-pulse-custom"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          {/* Skeleton Image */}
          <div className="w-full aspect-square bg-neon-cyan/10" />

          {/* Skeleton Content */}
          <div className="p-4 space-y-2">
            {/* Title skeleton - 2 lines */}
            <div className="space-y-2">
              <div className="h-4 bg-neon-cyan/20 rounded w-full" />
              <div className="h-4 bg-neon-cyan/20 rounded w-3/4" />
            </div>

            {/* Artist skeleton */}
            <div className="h-3 bg-neon-purple/20 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
