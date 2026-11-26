import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalogue";
import { prettyCategory } from "@/lib/format";
import { priceLabel } from "@/lib/price";

export function ProductCard({ product }: { product: Product }) {
  const price = priceLabel(product);

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block overflow-hidden rounded-xl border border-gold-500/30 bg-white shadow-sm transition-[transform,box-shadow] duration-200 hover:shadow-lg active:scale-[0.98]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-widest text-gold-600">
          {prettyCategory(product.category)}
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-maroon-700">
          {product.name}
        </h3>
        {price && <p className="mt-2 text-sm text-walnut-700">{price}</p>}
      </div>
    </Link>
  );
}
