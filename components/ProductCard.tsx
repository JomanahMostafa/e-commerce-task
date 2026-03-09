import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/api";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-500)] rounded-2xl"
    >
      <article className="h-full overflow-hidden rounded-2xl border border-gray-100 bg-white/60 shadow-md transition-transform duration-300 hover:shadow-2xl hover:-translate-y-1">
        {/* Image Container */}
        <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          {/* subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="flex flex-col justify-between p-5">
          {/* Title */}
          <h3 className="mb-3 line-clamp-2 text-base sm:text-sm md:text-base font-semibold text-gray-900 group-hover:text-[color:var(--brand-600)] transition-colors">
            {product.title}
          </h3>

          {/* Price */}
          <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-lg md:text-xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs font-semibold text-[color:var(--brand-600)] opacity-0 transition-opacity group-hover:opacity-100">
              View →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
