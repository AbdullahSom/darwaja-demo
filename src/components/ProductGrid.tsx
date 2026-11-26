import type { Product } from "@/lib/catalogue";
import { Reveal } from "./motion/Reveal";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="py-12 text-center text-walnut-700">
        No designs in this category yet. Please check back soon.
      </p>
    );
  }
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => (
        // Small per-column delay makes a row ripple in from left to right.
        <Reveal key={p.id} delay={(i % 4) * 0.06} y={20}>
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  );
}
