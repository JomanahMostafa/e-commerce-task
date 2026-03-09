import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";
import { Spinner } from "@/components/Spinner";

export default function Loading() {
  return (
    <main className="min-h-screen bg-white relative">
      {/* Overlay spinner */}
      <div className="fixed inset-0 flex items-center justify-center bg-white/75 z-50">
        <Spinner size={10} />
      </div>

      {/* Header */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Our Products
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Discover our carefully curated collection of premium items
          </p>
        </div>
      </div>

      {/* Products Grid Skeleton */}
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <ProductGridSkeleton />
      </div>
    </main>
  );
}
