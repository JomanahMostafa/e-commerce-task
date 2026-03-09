export function ProductCardSkeleton() {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-gray-100 bg-white/60 shadow-md">
      {/* Image Skeleton */}
      <div className="relative w-full overflow-hidden bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 animate-pulse h-48 sm:h-56" />

      {/* Content Skeleton */}
      <div className="flex flex-col justify-between p-4 sm:p-5">
        {/* Title Skeleton */}
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>

        {/* Price Skeleton */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="h-6 bg-gray-200 rounded w-20" />
          <div className="h-4 bg-gray-200 rounded w-12" />
        </div>
      </div>
    </div>
  );
}
