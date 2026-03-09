import Link from "next/link";

interface BreadcrumbProps {
  productName: string;
}

export function Breadcrumb({ productName }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <div className="page-container">
        <ol className="inline-flex items-center gap-3 rounded-full bg-white/60 backdrop-blur-sm px-4 py-2 shadow-sm">
          <li>
            <Link
              href="/"
              className="text-sm font-medium text-muted hover:text-[color:var(--brand-600)] transition-colors"
            >
              Home
            </Link>
          </li>
          <li>
            <svg
              className="h-4 w-4 text-gray-300"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </li>
          <li className="text-sm font-semibold text-gray-900">{productName}</li>
        </ol>
      </div>
    </nav>
  );
}
