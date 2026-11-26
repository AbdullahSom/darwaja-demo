import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  getProduct,
  getProducts,
  getRelatedProducts,
} from "@/lib/catalogue";
import { prettyCategory } from "@/lib/format";
import { priceLabel } from "@/lib/price";
import { customMessage, inquiryMessage, whatsappLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product, 3);
  const price = priceLabel(product);

  const specs = [
    { label: "Material", value: product.material },
    { label: "Size", value: product.dimensions },
    {
      label: "Custom orders",
      value: product.isCustomizable
        ? "Size, colour and finish can be changed"
        : "Ready design only",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-walnut-700">
        <Link href="/" className="hover:text-gold-600">
          Home
        </Link>{" "}
        /{" "}
        <Link
          href={`/category/${product.category}`}
          className="hover:text-gold-600"
        >
          {prettyCategory(product.category)}
        </Link>{" "}
        / <span className="text-maroon-700">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-500/40 bg-cream-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-gold-600">
            {prettyCategory(product.category)}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-maroon-700 sm:text-4xl">
            {product.name}
          </h1>
          {price && (
            <p className="mt-3 text-xl text-walnut-900">{price}</p>
          )}
          <p className="mt-5 leading-relaxed text-walnut-700">
            {product.description}
          </p>

          <dl className="mt-6 divide-y divide-gold-500/25 rounded-xl border border-gold-500/30 bg-white">
            {specs.map((s) => (
              <div key={s.label} className="grid grid-cols-3 gap-3 px-4 py-3">
                <dt className="text-sm font-medium text-maroon-700">
                  {s.label}
                </dt>
                <dd className="col-span-2 text-sm text-walnut-900">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton href={whatsappLink(inquiryMessage(product))}>
              Inquire on WhatsApp
            </WhatsAppButton>
            {product.isCustomizable && (
              <WhatsAppButton
                href={whatsappLink(customMessage(product))}
                variant="outline"
              >
                Request a custom version
              </WhatsAppButton>
            )}
          </div>
          <p className="mt-3 text-xs text-walnut-700">
            Opens WhatsApp with this design already mentioned in the message.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-maroon-700">
            More {prettyCategory(product.category)}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
