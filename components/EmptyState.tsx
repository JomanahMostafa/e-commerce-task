export function EmptyState() {
  return (
    <div className="flex min-h-96 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white/60 backdrop-blur-sm px-8 py-16 shadow-md">
      <div className="mb-4 rounded-full bg-gradient-to-br from-[color:var(--brand-100)] to-[color:var(--brand-500)] p-4 shadow-inner">
        <svg
          className="h-12 w-12 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
      </div>

      <h3 className="text-xl font-semibold text-gray-900">
        No products available
      </h3>
      <p className="mt-2 text-sm text-muted">Please try again later</p>
    </div>
  );
}
