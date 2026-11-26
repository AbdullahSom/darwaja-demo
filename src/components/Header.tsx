import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getCategories } from "@/lib/catalogue";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { WhatsAppButton } from "./WhatsAppButton";

export async function Header() {
  const categories = await getCategories();
  const links = [
    ...categories.map((c) => ({
      href: `/category/${c.slug}`,
      label: c.name,
    })),
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-gold-500/30 bg-cream-50/95 backdrop-blur">
      <div className="bg-maroon-900 px-4 py-1.5 text-center text-xs tracking-wide text-gold-300">
        {siteConfig.tagline} · Custom orders welcome
        <span className="hidden sm:inline"> · {siteConfig.phoneDisplay}</span>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" aria-label={`${siteConfig.name} home`}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          <Link
            href="/products"
            className="text-sm font-semibold text-maroon-700 hover:text-gold-600"
          >
            All Designs
          </Link>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-walnut-900 transition-colors hover:text-gold-600"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <WhatsAppButton href={whatsappLink(generalMessage)} size="sm">
              WhatsApp us
            </WhatsAppButton>
          </div>
          <MobileNav links={links} />
        </div>
      </div>
    </header>
  );
}
