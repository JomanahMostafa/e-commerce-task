import { Spinner } from "@/components/Spinner";

function ProductImageSkeleton() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative h-96 w-full overflow-hidden rounded-lg bg-gray-200 animate-pulse" />
    </div>
  );
}

function ProductInfoSkeleton() {
  return (
    <div className="flex flex-col justify-start">
      {/* Title Skeleton */}
      <div className="h-10 bg-gray-200 rounded animate-pulse w-3/4" />

      {/* Price Skeleton */}
      <div className="mt-6">
        <div className="h-12 bg-gray-200 rounded animate-pulse w-32" />
      </div>

      {/* Description Skeleton */}
      <div className="mt-8 border-t border-gray-200 pt-8">
        <div className="h-6 bg-gray-200 rounded animate-pulse w-32 mb-4" />
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-full" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-full" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3" />
        </div>
      </div>

      {/* Button Skeleton */}
      <div className="mt-12">
        <div className="h-10 bg-gray-200 rounded animate-pulse w-48" />
      </div>
    </div>
  );
}

export default function ProductPageLoading() {
  return (
    <>
      {/* Overlay Spinner */}
      <div className="fixed inset-0 flex items-center justify-center bg-white/75 z-50">
        <Spinner size={10} />
      </div>

      {/* Breadcrumb Skeleton */}
      <nav className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-4 sm:px-8">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-32" />
        </div>
      </nav>

      {/* Product Details Skeleton */}
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <ProductImageSkeleton />
            <ProductInfoSkeleton />
          </div>
        </div>
      </main>
    </>
  );
}
