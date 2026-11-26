import { siteConfig } from "@/config/site";
import type { Product } from "@/data/products";

/** Returns the text to show for a product's price, or null to show nothing. */
export function priceLabel(product: Product): string | null {
  const { priceMode, currency } = siteConfig;
  if (priceMode === "hidden") return null;
  if (priceMode === "show" && typeof product.price === "number") {
    return `${currency} ${product.price.toLocaleString("en-PK")}`;
  }
  return "Contact for price";
}
