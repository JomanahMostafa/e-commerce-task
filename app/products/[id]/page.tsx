import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProductById, getAllProductIds } from "@/lib/api";
import { Breadcrumb } from "@/components/Breadcrumb";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

// Generate static params for SSG
export async function generateStaticParams() {
  const ids = await getAllProductIds();
  return ids.map((id) => ({
    id: id.toString(),
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(parseInt(id, 10));

  return {
    title: `${product.title} - E-commerce Store`,
    description: product.description,
  };
}

async function ProductContent({ id }: { id: number }) {
  const product = await getProductById(id);

  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb productName={product.title} />

      {/* Product Details */}
      <main className="min-h-screen">
        <div className="page-container py-12 sm:py-16">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            {/* Product Image */}
            <div className="flex items-center justify-center">
              <div className="relative w-full overflow-hidden rounded-2xl bg-gray-100 shadow-lg aspect-[4/3] sm:aspect-square">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-start">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                {product.title}
              </h1>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[color:var(--brand-600)]">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm text-muted"> incl. VAT</span>
              </div>

              {/* Description */}
              <div className="mt-8 border-t border-gray-200 pt-8">
                <h2 className="text-lg font-semibold text-gray-900">
                  Description
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  {product.description}
                </p>
              </div>

              {/* Additional Images */}
              {product.images && product.images.length > 0 && (
                <div className="mt-12 border-t border-gray-200 pt-8">
                  <h2 className="text-lg font-semibold text-gray-900">
                    More Images
                  </h2>
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {product.images.slice(0, 6).map((image, index) => (
                      <div
                        key={index}
                        className="group relative aspect-square w-full overflow-hidden rounded-xl bg-gray-100 shadow-sm transition-all duration-300 hover:shadow-lg"
                      >
                        <Image
                          src={image}
                          alt={`${product.title} - Image ${index + 2}`}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Back Button */}
              <div className="mt-12 flex gap-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-6 py-3 text-sm font-medium text-muted hover:text-[color:var(--brand-600)]"
                >
                  ← Back to Products
                </Link>

                <button className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-600)] px-6 py-3 text-white font-semibold shadow-lg hover:bg-[color:var(--brand-500)] transition-transform hover:-translate-y-0.5">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const productId = parseInt(id, 10);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductContent id={productId} />
    </Suspense>
  );
}
