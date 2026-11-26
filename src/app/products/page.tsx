import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductGrid";
import { getCategories, getProductsByCategory } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "All Designs",
  description: "Browse every furniture design in our showroom.",
};

export default async function ProductsPage() {
  const categories = await getCategories();
  const groups = await Promise.all(
    categories.map(async (c) => ({
      category: c,
      items: await getProductsByCategory(c.slug),
    })),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-maroon-700">
        All Designs
      </h1>
      <p className="mt-2 text-walnut-700">
        Every piece can be made to your size and finish.
      </p>

      <nav
        aria-label="Jump to category"
        className="mt-6 flex flex-wrap gap-2"
      >
        {categories.map((c) => (
          <a
            key={c.slug}
            href={`#${c.slug}`}
            className="rounded-full border border-gold-500/60 px-4 py-1.5 text-sm text-maroon-700 transition-colors hover:bg-maroon-700 hover:text-cream-50"
          >
            {c.name}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-14">
        {groups.map(({ category, items }) => (
          <section key={category.slug} id={category.slug} className="scroll-mt-32">
            <div className="mb-5 flex items-end justify-between gap-4 border-b border-gold-500/30 pb-3">
              <h2 className="font-display text-2xl font-semibold text-maroon-700">
                {category.name}
              </h2>
              <Link
                href={`/category/${category.slug}`}
                className="text-sm text-gold-600 hover:underline"
              >
                View all
              </Link>
            </div>
            <ProductGrid products={items} />
          </section>
        ))}
      </div>
    </div>
  );
}
