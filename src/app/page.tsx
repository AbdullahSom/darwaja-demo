import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CategoryTile } from "@/components/CategoryTile";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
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

/** Start delay (seconds) for the CSS entrance animation on the hero. */
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default async function HomePage() {
  const [categories, featured, all] = await Promise.all([
    getCategories(),
    getFeaturedProducts(4),
    getProducts(),
  ]);
  const heroImage = all[0]?.image;

  return (
      <div>
        {/* Hero. Uses CSS animation (not JS) so it plays even before scripts load. */}
        <section className="bg-maroon-900 bg-diamonds text-cream-50">
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:gap-10 sm:px-6 sm:py-10 lg:grid-cols-2 lg:py-20">
            <div>
              <p
                  className="hero-in text-sm uppercase tracking-[0.3em] text-gold-400"
                  style={delay(0.05)}
              >
                {siteConfig.tagline}
              </p>
              <h1
                  className="hero-in mt-3 font-display text-[2rem] font-semibold leading-tight sm:mt-4 sm:text-5xl lg:text-6xl"
                  style={delay(0.15)}
              >
                Furniture made for the Pakistani home
              </h1>
              <p
                  className="hero-in mt-3 max-w-lg text-base leading-relaxed text-cream-200 sm:mt-5 sm:text-lg"
                  style={delay(0.3)}
              >
                Sofas, beds, tables, cupboards, doors and frames in solid wood.
                Pick a design from our catalogue, or have it made your way.
              </p>
              <div
                  className="hero-in mt-5 flex flex-wrap gap-3 sm:mt-8"
                  style={delay(0.45)}
              >
                <Link
                    href="/products"
                    className="inline-flex items-center rounded-full bg-gold-400 px-6 py-3 font-medium text-maroon-900 transition-[transform,background-color] hover:bg-gold-300 active:scale-95"
                >
                  Browse all designs
                </Link>
                <WhatsAppButton href={whatsappLink(generalMessage)}>
                  Chat on WhatsApp
                </WhatsAppButton>
              </div>
            </div>

            {heroImage && (
                <div
                    className="hero-arch relative mx-auto aspect-[4/5] w-full max-w-[12.5rem] overflow-hidden rounded-t-[999px] border-4 border-gold-400/70 shadow-2xl sm:max-w-sm"
                    style={delay(0.3)}
                >
                  <Image
                      src={heroImage}
                      alt="Featured furniture design"
                      fill
                      priority
                      sizes="(min-width: 1024px) 24rem, 70vw"
                      className="object-cover"
                  />
                </div>
            )}
          </div>
        </section>

        {/* Categories */}
        <section>
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
            <Reveal>
              <SectionHeading
                  title="Explore by category"
                  subtitle="Everything for your home, crafted in our Sialkot workshop."
              />
            </Reveal>
            <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
              {categories.map((c) => (
                  <StaggerItem key={c.slug}>
                    <CategoryTile
                        category={c}
                        image={all.find((p) => p.category === c.slug)?.image}
                    />
                  </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* Featured (horizontal swipe carousel on mobile, grid on sm+) */}
        <section className="bg-cream-100">
          <div className="mx-auto max-w-7xl py-12 sm:px-6 lg:py-16">
            <div className="px-4 sm:px-0">
              <Reveal>
                <SectionHeading
                    title="Featured designs"
                    subtitle="A few favourites from the showroom."
                />
              </Reveal>
            </div>
            <Stagger className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {featured.map((p) => (
                  <StaggerItem
                      key={p.id}
                      className="w-[78vw] max-w-[19rem] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink"
                  >
                    <ProductCard product={p} />
                  </StaggerItem>
              ))}
            </Stagger>
            <Reveal className="mt-8 px-4 text-center sm:mt-10 sm:px-0">
              <Link
                  href="/products"
                  className="font-medium text-maroon-700 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-600"
              >
                See the full catalogue
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Custom orders */}
        <section className="bg-peacock-900 bg-dots text-mint-100">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
            <Reveal>
              <SectionHeading
                  variant="peacock"
                  title="Made your way"
                  subtitle="Every design here can be adjusted to your size, colour and finish."
              />
            </Reveal>
            <Stagger role="list" className="grid gap-4 md:grid-cols-3 md:gap-8">
              {steps.map((s, i) => (
                  <StaggerItem
                      key={s.title}
                      role="listitem"
                      className="flex items-start gap-4 rounded-xl border border-coral-400/40 bg-peacock-700/70 p-5 md:block md:p-6"
                  >
                <span className="font-display text-3xl leading-none text-coral-400 md:text-4xl">
                  {i + 1}
                </span>
                    <div>
                      <h3 className="font-display text-xl text-white md:mt-2">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm text-mint-200 md:mt-2 md:text-base">
                        {s.text}
                      </p>
                    </div>
                  </StaggerItem>
              ))}
            </Stagger>
            <Reveal className="mt-8 text-center sm:mt-10" delay={0.1}>
              <WhatsAppButton
                  href={whatsappLink(
                      "Assalam o Alaikum, I would like to get a piece made to my own size and finish.",
                  )}
              >
                Start a custom order
              </WhatsAppButton>
            </Reveal>
          </div>
        </section>

        {/* Visit (blends seamlessly into the maroon Footer directly below) */}
        <section className="bg-maroon-900 bg-diamonds text-cream-200">
          <Reveal className="mx-auto max-w-3xl px-4 pt-12 pb-6 text-center sm:px-6 sm:pb-8 lg:pt-16">
            <h2 className="font-display text-3xl font-semibold text-gold-300">
              Visit our showroom
            </h2>
            <p className="mt-3 text-cream-200">{siteConfig.address}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-gold-400 px-6 py-3 font-medium text-cream-50 transition-[transform,background-color,color] hover:bg-gold-400 hover:text-maroon-900 active:scale-95"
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
          </Reveal>
        </section>
      </div>
  );
}
