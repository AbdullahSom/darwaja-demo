import Image from "next/image";
import Link from "next/link";
import { CategoryTile } from "@/components/CategoryTile";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";
import {
  getCategories,
  getFeaturedProducts,
  getProducts,
} from "@/lib/catalogue";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";

const steps = [
  {
    title: "Pick a design",
    text: "Browse the catalogue and choose a piece close to what you imagine.",
  },
  {
    title: "Tell us your changes",
    text: "Different size, colour, polish or carving? Message us on WhatsApp.",
  },
  {
    title: "We build and deliver",
    text: "Our workshop makes it to order and delivers it to your home.",
  },
];

export default async function HomePage() {
  const [categories, featured, all] = await Promise.all([
    getCategories(),
    getFeaturedProducts(4),
    getProducts(),
  ]);
  const heroImage = all[0]?.image;

  return (
    <>
      {/* Hero */}
      <section className="bg-maroon-900 bg-diamonds text-cream-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gold-400">
              {siteConfig.tagline}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Furniture made for the Pakistani home
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream-200">
              Sofas, beds, tables, cupboards, doors and frames in solid wood.
              Pick a design from our catalogue, or have it made your way.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center rounded-full bg-gold-400 px-6 py-3 font-medium text-maroon-900 transition-colors hover:bg-gold-300"
              >
                Browse all designs
              </Link>
              <WhatsAppButton href={whatsappLink(generalMessage)}>
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
          </div>

          {heroImage && (
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-[999px] border-4 border-gold-400/70 shadow-2xl">
              <Image
                src={heroImage}
                alt="Featured furniture design"
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 80vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading
          title="Explore by category"
          subtitle="Everything for your home, crafted in our Sialkot workshop."
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          {categories.map((c) => (
            <CategoryTile
              key={c.slug}
              category={c}
              image={all.find((p) => p.category === c.slug)?.image}
            />
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-cream-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            title="Featured designs"
            subtitle="A few favourites from the showroom."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="font-medium text-maroon-700 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-600"
            >
              See the full catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* Custom orders */}
      <section className="bg-forest-900 bg-diamonds py-16 text-cream-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            light
            title="Made your way"
            subtitle="Every design here can be adjusted to your size, colour and finish."
          />
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-xl border border-gold-400/30 bg-forest-700/60 p-6"
              >
                <span className="font-display text-4xl text-gold-400">
                  {i + 1}
                </span>
                <h3 className="mt-2 font-display text-xl">{s.title}</h3>
                <p className="mt-2 text-cream-200">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Visit */}
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-maroon-700">
          Visit our showroom
        </h2>
        <p className="mt-3 text-walnut-700">{siteConfig.address}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-maroon-700 px-6 py-3 font-medium text-maroon-700 transition-colors hover:bg-maroon-700 hover:text-cream-50"
          >
            Directions and hours
          </Link>
          <WhatsAppButton
            href={whatsappLink(generalMessage)}
            variant="outline"
          >
            Ask us a question
          </WhatsAppButton>
        </div>
      </section>
    </>
  );
}
