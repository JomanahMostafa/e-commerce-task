import { Product } from "@/lib/api";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      role="list"
    >
      {products.map((product, i) => (
        <div key={product.id} role="listitem">
          {/* Mark first two images as priority for LCP */}
          <ProductCard product={product} priority={i < 2} />
        </div>
      ))}
    </div>
  );
}
