/**
 * Site-wide settings. Everything the client might want to change lives here.
 * All contact details below are DUMMY values for the demo.
 */
export const siteConfig = {
  name: "Noor Mahal Furniture",
  shortName: "Noor Mahal",
  tagline: "Handcrafted in Sialkot",
  description:
    "Traditional and contemporary Pakistani furniture, made to order in Sialkot. Browse sofas, beds, tables, cupboards, doors and door frames.",

  // Used to build the product link inside WhatsApp messages.
  // Set NEXT_PUBLIC_SITE_URL in .env.local once the real domain exists.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // International format, digits only, no "+" or leading zero. DUMMY number.
  whatsappNumber: "923001234567",
  phoneDisplay: "0300 1234567",
  email: "info@example.com",
  address: "Main Showroom Road, Sialkot, Punjab, Pakistan",
  hours: [
    { days: "Monday - Saturday", time: "10:00 AM - 8:00 PM" },
    { days: "Friday", time: "10:00 AM - 12:30 PM, 3:00 PM - 8:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],

  /**
   * Price display, decided later with the client:
   *  - "hidden"  : show nothing
   *  - "contact" : show "Contact for price"
   *  - "show"    : show product.price when it exists, else "Contact for price"
   */
  priceMode: "contact" as "hidden" | "contact" | "show",
  currency: "Rs",
};
