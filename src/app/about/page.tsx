import type { Metadata } from "next";
import { OrnamentDivider } from "@/components/OrnamentDivider";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${siteConfig.name}, furniture makers in Sialkot.`,
};

const values = [
  {
    title: "Solid wood",
    text: "We work with sheesham and deodar chosen for strength and grain.",
  },
  {
    title: "Hand finishing",
    text: "Carving, polish and detailing are done by experienced craftsmen.",
  },
  {
    title: "Made to order",
    text: "Your size, your colour, your finish. Nothing is off the shelf.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-center font-display text-4xl font-semibold text-maroon-700">
        About {siteConfig.shortName}
      </h1>
      <OrnamentDivider className="mt-3" />

      {/* SAMPLE COPY: replace with the showroom's real story. */}
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-walnut-700">
        <p>
          {siteConfig.name} is a Sialkot furniture showroom and workshop
          making pieces for homes across Pakistan. We build in the traditional
          style, with carved detail and deep polish, and we also make cleaner,
          simpler designs for newer homes.
        </p>
        <p>
          Most of what you see in this catalogue can be changed. If you like a
          design but want a different size, colour or finish, tell us and we
          will make it that way.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map((v) => (
          <div
            key={v.title}
            className="rounded-xl border border-gold-500/30 bg-white p-6 text-center"
          >
            <h2 className="font-display text-xl font-semibold text-maroon-700">
              {v.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-walnut-700">
              {v.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
