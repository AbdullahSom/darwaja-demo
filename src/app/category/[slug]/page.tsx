import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/ProductGrid";
import {
  getCategories,
  getCategory,
  getProductsByCategory,
} from "@/lib/catalogue";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return {};
  return { title: category.name, description: category.blurb };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [category, categories, items] = await Promise.all([
    getCategory(slug),
    getCategories(),
    getProductsByCategory(slug),
  ]);
  if (!category) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-walnut-700">
        <Link href="/" className="hover:text-gold-600">
          Home
        </Link>{" "}
        / <span className="text-maroon-700">{category.name}</span>
      </nav>

      <h1 className="mt-3 font-display text-4xl font-semibold text-maroon-700">
        {category.name}
      </h1>
      <p className="mt-2 max-w-2xl text-walnut-700">{category.blurb}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            aria-current={c.slug === slug ? "page" : undefined}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              c.slug === slug
                ? "border-maroon-700 bg-maroon-700 text-cream-50"
                : "border-gold-500/60 text-maroon-700 hover:bg-cream-100"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <ProductGrid products={items} />
      </div>
    </div>
  );
}
