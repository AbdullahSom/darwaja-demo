import type { Metadata } from "next";
import { OrnamentDivider } from "@/components/OrnamentDivider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact & Showroom",
  description: `Visit ${siteConfig.name} in Sialkot or message us on WhatsApp.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="text-center font-display text-4xl font-semibold text-maroon-700">
        Visit or contact us
      </h1>
      <OrnamentDivider className="mt-3" />

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-maroon-700">
              Showroom
            </h2>
            <p className="mt-2 text-walnut-700">{siteConfig.address}</p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-maroon-700">
              Phone and email
            </h2>
            <p className="mt-2 text-walnut-700">
              <a
                href={`tel:+${siteConfig.whatsappNumber}`}
                className="hover:text-gold-600"
              >
                {siteConfig.phoneDisplay}
              </a>
              <br />
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-gold-600"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-maroon-700">
              Opening hours
            </h2>
            <ul className="mt-2 space-y-1 text-walnut-700">
              {siteConfig.hours.map((h) => (
                <li key={h.days}>
                  <span className="font-medium text-walnut-900">{h.days}:</span>{" "}
                  {h.time}
                </li>
              ))}
            </ul>
          </div>

          <WhatsAppButton href={whatsappLink(generalMessage)}>
            Message us on WhatsApp
          </WhatsAppButton>
        </div>

        {/* MAP PLACEHOLDER: paste the Google Maps embed <iframe> here once the real location is known. */}
        <div className="flex min-h-72 items-center justify-center rounded-2xl border border-dashed border-gold-500/60 bg-cream-100 p-6 text-center text-walnut-700">
          <p>
            Map goes here.
            <br />
            <span className="text-sm">
              Google Maps embed for the showroom location.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
