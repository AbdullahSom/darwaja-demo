/**
 * DEMO DATA
 * Later this file is replaced by a CMS/database. The UI only talks to the
 * functions in src/lib/catalogue.ts, so swapping the source means editing
 * that one file and nothing else.
 */

export type CategorySlug =
  | "sofas"
  | "beds"
  | "tables"
  | "cupboards"
  | "doors"
  | "door-frames";

export interface Category {
  slug: CategorySlug;
  name: string;
  blurb: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  /** Path under /public, or a full URL once real photos exist. */
  image: string;
  description: string;
  material: string;
  dimensions: string;
  isCustomizable: boolean;
  /** Optional. Only displayed when siteConfig.priceMode === "show". */
  price?: number;
  featured?: boolean;
}

export const categories: Category[] = [
  {
    slug: "sofas",
    name: "Sofas",
    blurb: "Carved frames, deep cushions and rich upholstery for the drawing room.",
  },
  {
    slug: "beds",
    name: "Beds",
    blurb: "Bridal and everyday beds with hand-carved headboards.",
  },
  {
    slug: "tables",
    name: "Tables",
    blurb: "Dining, centre and console tables in solid wood.",
  },
  {
    slug: "cupboards",
    name: "Cupboards",
    blurb: "Spacious wardrobes and almirahs with traditional detailing.",
  },
  {
    slug: "doors",
    name: "Doors",
    blurb: "Solid wood doors, plain or carved, for every room.",
  },
  {
    slug: "door-frames",
    name: "Door Frames",
    blurb: "Sturdy frames and architraves finished to match your doors.",
  },
];

export const products: Product[] = [
  // ---------- Sofas ----------
  {
    id: "sofa-01",
    slug: "shahi-chesterfield-sofa-set",
    name: "Shahi Chesterfield Sofa Set",
    category: "sofas",
    image: "/placeholders/sofa-01.svg",
    description:
      "A 7-seater sofa set with a hand-carved sheesham frame and deep-buttoned backs. Finished in a rich polish that suits formal drawing rooms.",
    material: "Sheesham wood, velvet upholstery",
    dimensions: "3+2+1+1 seater set",
    isCustomizable: true,
    price: 185000,
    featured: true,
  },
  {
    id: "sofa-02",
    slug: "mughal-carved-sofa-set",
    name: "Mughal Carved Sofa Set",
    category: "sofas",
    image: "/placeholders/sofa-02.svg",
    description:
      "Inspired by Mughal-era motifs, with floral carving along the arms and crest rail. Comes with matching centre and side tables on request.",
    material: "Sheesham wood, jacquard fabric",
    dimensions: "3+2+1 seater set",
    isCustomizable: true,
    price: 165000,
  },
  // ---------- Beds ----------
  {
    id: "bed-01",
    slug: "royal-bridal-bed",
    name: "Royal Bridal Bed",
    category: "beds",
    image: "/placeholders/bed-01.svg",
    description:
      "A statement king-size bed with a tall carved headboard and padded centre panel. A popular choice for wedding furniture sets.",
    material: "Sheesham wood, polished",
    dimensions: "King size, 6 ft x 6.5 ft",
    isCustomizable: true,
    price: 145000,
    featured: true,
  },
  {
    id: "bed-02",
    slug: "lahori-jharoka-bed",
    name: "Lahori Jharoka Bed",
    category: "beds",
    image: "/placeholders/bed-02.svg",
    description:
      "The headboard is shaped like a traditional jharoka arch with fine lattice work. Available with or without storage drawers.",
    material: "Deodar wood, walnut finish",
    dimensions: "King size, 6 ft x 6.5 ft",
    isCustomizable: true,
    price: 120000,
  },
  // ---------- Tables ----------
  {
    id: "table-01",
    slug: "nawab-dining-table",
    name: "Nawab Dining Table",
    category: "tables",
    image: "/placeholders/table-01.svg",
    description:
      "A heavy solid-wood dining table with carved legs, seating eight comfortably. Matching chairs are made to order.",
    material: "Sheesham wood",
    dimensions: "8 ft x 3.5 ft, 2.5 ft high",
    isCustomizable: true,
    price: 95000,
    featured: true,
  },
  {
    id: "table-02",
    slug: "chinioti-centre-table",
    name: "Chinioti Centre Table",
    category: "tables",
    image: "/placeholders/table-02.svg",
    description:
      "A compact centre table in the Chiniot style, with inlay on the top and a lower shelf for storage.",
    material: "Sheesham wood with brass inlay",
    dimensions: "4 ft x 2 ft, 1.5 ft high",
    isCustomizable: true,
    price: 38000,
  },
  // ---------- Cupboards ----------
  {
    id: "cupboard-01",
    slug: "classic-three-door-wardrobe",
    name: "Classic Three-Door Wardrobe",
    category: "cupboards",
    image: "/placeholders/cupboard-01.svg",
    description:
      "A roomy three-door wardrobe with a full-length mirror, hanging space and internal shelves. Carved cornice along the top.",
    material: "Sheesham veneer on solid frame",
    dimensions: "6 ft wide x 7 ft high x 2 ft deep",
    isCustomizable: true,
    price: 110000,
    featured: true,
  },
  {
    id: "cupboard-02",
    slug: "heritage-two-door-almirah",
    name: "Heritage Two-Door Almirah",
    category: "cupboards",
    image: "/placeholders/cupboard-02.svg",
    description:
      "A traditional two-door almirah with raised panels and brass handles. Sized for bedrooms where space is limited.",
    material: "Deodar wood, lacquer finish",
    dimensions: "4 ft wide x 6.5 ft high x 2 ft deep",
    isCustomizable: true,
    price: 72000,
  },
  // ---------- Doors ----------
  {
    id: "door-01",
    slug: "carved-main-entrance-door",
    name: "Carved Main Entrance Door",
    category: "doors",
    image: "/placeholders/door-01.svg",
    description:
      "A solid, double-panel main door with deep carving, built to handle weather and daily use. Brass fittings available.",
    material: "Solid deodar wood",
    dimensions: "Standard 3 ft x 7 ft, other sizes to order",
    isCustomizable: true,
    price: 65000,
    featured: true,
  },
  {
    id: "door-02",
    slug: "four-panel-room-door",
    name: "Four-Panel Room Door",
    category: "doors",
    image: "/placeholders/door-02.svg",
    description:
      "A clean four-panel interior door in a smooth polished finish. Suitable for bedrooms and bathrooms.",
    material: "Sheesham wood",
    dimensions: "Standard 3 ft x 7 ft, other sizes to order",
    isCustomizable: true,
    price: 28000,
  },
  // ---------- Door frames ----------
  {
    id: "frame-01",
    slug: "carved-architrave-door-frame",
    name: "Carved Architrave Door Frame",
    category: "door-frames",
    image: "/placeholders/frame-01.svg",
    description:
      "A frame with a decorative carved top piece, designed to pair with our main entrance doors.",
    material: "Solid deodar wood",
    dimensions: "Standard 3 ft x 7 ft opening, other sizes to order",
    isCustomizable: true,
    price: 22000,
  },
  {
    id: "frame-02",
    slug: "plain-solid-door-frame",
    name: "Plain Solid Door Frame",
    category: "door-frames",
    image: "/placeholders/frame-02.svg",
    description:
      "A sturdy, plain frame with a clean profile for interior doors. Treated against termites.",
    material: "Deodar wood, treated",
    dimensions: "Standard 3 ft x 7 ft opening, other sizes to order",
    isCustomizable: true,
    price: 14000,
  },
];
