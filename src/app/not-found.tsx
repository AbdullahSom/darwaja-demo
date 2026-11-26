import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-semibold text-maroon-700">
        Page not found
      </h1>
      <p className="mt-3 text-walnut-700">
        We could not find that page. It may have been moved or removed.
      </p>
      <Link
        href="/products"
        className="mt-8 inline-flex items-center rounded-full bg-maroon-700 px-6 py-3 font-medium text-cream-50 transition-colors hover:bg-maroon-600"
      >
        Browse all designs
      </Link>
    </div>
  );
}
