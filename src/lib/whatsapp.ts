import { siteConfig } from "@/config/site";
import type { Product } from "@/data/products";

export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productUrl(product: Product): string {
  return `${siteConfig.url}/product/${product.slug}`;
}

export function inquiryMessage(product: Product): string {
  return `Assalam o Alaikum, I am interested in "${product.name}". Please share more details.\n${productUrl(product)}`;
}

export function customMessage(product: Product): string {
  return `Assalam o Alaikum, I would like a custom version of "${product.name}" (different size, colour or finish). Can we discuss?\n${productUrl(product)}`;
}

export const generalMessage =
  "Assalam o Alaikum, I would like to know more about your furniture.";
