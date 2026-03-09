import { Suspense } from "react";
import { getProducts } from "@/lib/api";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";
import { EmptyState } from "@/components/EmptyState";

export const metadata = {
  title: "Products - E-commerce Store",
  description: "Browse our collection of quality products",
};

async function ProductsContent() {
  const products = await getProducts();

  if (!products || products.length === 0) {
    return <EmptyState />;
  }

  return (
    <>
      {/* Product Count Badge */}
      <div className="mb-8 inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-2">
        <span className="text-sm font-medium text-gray-600">
          Showing{" "}
          <span className="font-semibold text-gray-900">{products.length}</span>{" "}
          Products
        </span>
      </div>
      <ProductGrid products={products} />
    </>
  );
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white to-[color:var(--brand-50)] border-b border-gray-100">
        <div className="page-container py-20">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
              Discover Premium Products
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
              Curated selection of high-quality items with a modern shopping
              experience.
            </p>

            <div className="mt-8 flex items-center justify-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-600)] px-6 py-3 text-white font-semibold shadow-lg hover:bg-[color:var(--brand-500)] transition-transform hover:-translate-y-0.5"
              >
                Browse Products
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-5 py-3 text-sm font-medium text-muted hover:text-[color:var(--brand-600)]"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section with Suspense */}
      <section id="products" className="py-12 sm:py-16">
        <div className="page-container">
          <Suspense fallback={<ProductGridSkeleton />}>
            <ProductsContent />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
