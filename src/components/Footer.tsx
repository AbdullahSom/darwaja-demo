import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getCategories } from "@/lib/catalogue";
import { Logo } from "./Logo";

// Cache Components forbids reading the current time during prerender unless
// it is cached; this keeps the copyright year current without making the
// whole footer dynamic.
async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const categories = await getCategories();
  const year = await getCurrentYear();

  return (
      <footer className="bg-maroon-900 bg-diamonds text-cream-200">
        <div className="mx-auto max-w-7xl px-4 pt-4 pb-12 sm:px-6 sm:pt-6">
          <div className="grid gap-10 border-t border-gold-500/20 pt-10 md:grid-cols-3">
            <div>
              <Logo light />
              <p className="mt-4 max-w-xs text-sm leading-relaxed">
                {siteConfig.description}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg text-gold-300">Our Designs</h3>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {categories.map((c) => (
                    <li key={c.slug}>
                      <Link
                          href={`/category/${c.slug}`}
                          className="hover:text-gold-300"
                      >
                        {c.name}
                      </Link>
                    </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg text-gold-300">Visit Us</h3>
              <address className="mt-4 space-y-2 text-sm not-italic">
                <p>{siteConfig.address}</p>
                <p>{siteConfig.phoneDisplay}</p>
                <p>{siteConfig.email}</p>
                <p className="pt-1 text-cream-200/80">
                  {siteConfig.hours[0].days}: {siteConfig.hours[0].time}
                </p>
              </address>
            </div>
          </div>
        </div>
        <div className="border-t border-gold-500/20 px-4 py-4 text-center text-xs text-cream-200/70">
          © {year} {siteConfig.name}. All rights reserved.
        </div>
      </footer>
  );
}