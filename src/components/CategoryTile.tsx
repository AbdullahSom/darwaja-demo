import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/catalogue";

export function CategoryTile({
  category,
  image,
}: {
  category: Category;
  image?: string;
}) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-xl border border-gold-500/40"
    >
      {image && (
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/90 via-maroon-900/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <h3 className="font-display text-xl font-semibold text-cream-50 sm:text-2xl">
          {category.name}
        </h3>
        <p className="mt-1 hidden text-sm text-cream-200 sm:block">
          {category.blurb}
        </p>
      </div>
    </Link>
  );
}
