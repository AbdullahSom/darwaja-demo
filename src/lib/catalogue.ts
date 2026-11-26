/**
 * The ONLY file the UI uses to read catalogue data.
 * When a CMS (Sanity, Payload, etc.) or database is chosen, rewrite the
 * bodies of these functions. Keep the return types and nothing else changes.
 */
import {
  categories,
  products,
  type Category,
  type CategorySlug,
  type Product,
} from "@/data/products";

export type { Category, CategorySlug, Product };

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  return categories.find((c) => c.slug === slug);
}

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getProductsByCategory(
  category: string,
): Promise<Product[]> {
  return products.filter((p) => p.category === category);
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  return products.filter((p) => p.featured).slice(0, limit);
}

export async function getRelatedProducts(
  product: Product,
  limit = 3,
): Promise<Product[]> {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
