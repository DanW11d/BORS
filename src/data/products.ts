export type ProductCategory =
  | "tops"
  | "bottoms"
  | "outerwear"
  | "accessories";

export interface ProductCardModel {
  id: string;
  slug: string;
  title: string;
  category: ProductCategory;
  story: string;
  descriptionLong: string;
  highlights: string[];
  materials: string;
  fit: string;
  care: string;
  palette: string;
  featured?: boolean;
  order?: number;
  primaryImageUrl?: string;
  secondaryImageUrl?: string;
  primaryGradient: string;
  secondaryGradient: string;
}

export const productCards: ProductCardModel[] = [
  {
    id: "01",
    slug: "obsidian-jacket",
    title: "Obsidian Jacket",
    category: "outerwear",
    story: "Architectural shoulder line with restrained military confidence.",
    descriptionLong:
      "Obsidian Jacket is built as a power silhouette. The shape stays strict through movement while matte-finish material preserves calm luxury without visual noise.",
    highlights: [
      "Structured shoulder with controlled volume",
      "Double-layer front closure for clean geometry",
      "Subtle metallic accent on cuff seam",
    ],
    materials: "Wool blend with dense technical lining",
    fit: "Relaxed tailored fit",
    care: "Dry clean only",
    palette: "Obsidian black / warm gold accent",
    featured: true,
    order: 1,
    primaryGradient:
      "linear-gradient(135deg, #1f1f1f 0%, #2a2a2a 44%, #0f0f0f 100%)",
    secondaryGradient:
      "linear-gradient(135deg, #36322c 0%, #c9a84c 32%, #1a1a1a 100%)",
  },
  {
    id: "02",
    slug: "lynx-knit",
    title: "Lynx Knit",
    category: "tops",
    story: "Soft geometry balanced by a narrow golden edge detail.",
    descriptionLong:
      "Lynx Knit translates tactile comfort into a status-ready top. Soft contour and intentional minimal finishing make it suitable for layered premium looks.",
    highlights: [
      "Refined collar line with clean neck framing",
      "Gold-thread edge detail",
      "Balanced drape without oversize effect",
    ],
    materials: "Premium cotton and merino blend",
    fit: "Regular fit with soft drape",
    care: "Hand wash cold",
    palette: "Ivory beige / graphite / gold",
    featured: true,
    order: 2,
    primaryGradient:
      "linear-gradient(145deg, #e8e0d5 0%, #cbc3b7 46%, #9d8f7d 100%)",
    secondaryGradient:
      "linear-gradient(145deg, #121212 0%, #3b342b 38%, #c9a84c 100%)",
  },
  {
    id: "03",
    slug: "night-tailored-trousers",
    title: "Night Tailored Trousers",
    category: "bottoms",
    story: "Precise vertical cut that elongates movement without excess.",
    descriptionLong:
      "Night Tailored Trousers are designed to create a clean vertical rhythm. Minimal lines and a stable waist form a sharp silhouette for day-to-evening transitions.",
    highlights: [
      "High-precision crease line",
      "Concealed side fastening",
      "Weighted hem for stable movement",
    ],
    materials: "Dense viscose-wool suiting",
    fit: "High-rise straight fit",
    care: "Dry clean only",
    palette: "Night charcoal / deep black",
    featured: true,
    order: 3,
    primaryGradient:
      "linear-gradient(140deg, #181818 0%, #252525 41%, #3b3b3b 100%)",
    secondaryGradient:
      "linear-gradient(140deg, #322d24 0%, #c9a84c 35%, #0f0f0f 100%)",
  },
  {
    id: "04",
    slug: "crest-belt",
    title: "Crest Belt",
    category: "accessories",
    story: "Minimal buckle with subtle heraldic reference to the brand symbol.",
    descriptionLong:
      "Crest Belt is a small-format statement piece. The buckle geometry references the lynx emblem and anchors monochrome looks with a controlled metallic accent.",
    highlights: [
      "Micro-logo geometry on buckle",
      "Italian calf leather base",
      "Quick-release hidden lock",
    ],
    materials: "Calf leather with alloy buckle",
    fit: "Adjustable unisex sizing",
    care: "Wipe with dry cloth, avoid moisture",
    palette: "Graphite black / muted gold",
    featured: true,
    order: 4,
    primaryGradient:
      "linear-gradient(135deg, #2a2a2a 0%, #111111 55%, #2f2f2f 100%)",
    secondaryGradient:
      "linear-gradient(135deg, #c9a84c 0%, #7f6a33 48%, #131313 100%)",
  },
  {
    id: "05",
    slug: "ivory-structured-shirt",
    title: "Ivory Structured Shirt",
    category: "tops",
    story: "Controlled volume with calm drape for formal-day transitions.",
    descriptionLong:
      "Ivory Structured Shirt blends architectural precision with soft texture. It holds silhouette discipline while preserving fluid movement at shoulder and sleeve.",
    highlights: [
      "Extended cuff with hidden seam construction",
      "Structured shoulder frame",
      "Tone-on-tone buttons",
    ],
    materials: "Premium cotton sateen",
    fit: "Structured regular fit",
    care: "Machine wash gentle, low spin",
    palette: "Ivory / warm beige",
    featured: false,
    order: 5,
    primaryGradient:
      "linear-gradient(145deg, #faf7f2 0%, #e8e0d5 52%, #c7bcaa 100%)",
    secondaryGradient:
      "linear-gradient(145deg, #3d3528 0%, #c9a84c 44%, #101010 100%)",
  },
  {
    id: "06",
    slug: "metropolitan-coat",
    title: "Metropolitan Coat",
    category: "outerwear",
    story: "Long silhouette for cinematic movement in urban evening light.",
    descriptionLong:
      "Metropolitan Coat creates cinematic presence through length and density. The silhouette follows the body line without overfitting and stays sharp in motion.",
    highlights: [
      "Long line cut with clean front plane",
      "Deep lapel with restrained roll",
      "Internal utility pocket system",
    ],
    materials: "Wool-cashmere outer with viscose lining",
    fit: "Long regular tailored fit",
    care: "Dry clean only",
    palette: "Metropolitan black / smoke graphite",
    featured: false,
    order: 6,
    primaryGradient:
      "linear-gradient(145deg, #141414 0%, #222222 47%, #343434 100%)",
    secondaryGradient:
      "linear-gradient(145deg, #3f3830 0%, #c9a84c 31%, #191919 100%)",
  },
  {
    id: "07",
    slug: "graphite-skirt",
    title: "Graphite Skirt",
    category: "bottoms",
    story: "Clean angular paneling that holds shape through motion.",
    descriptionLong:
      "Graphite Skirt is engineered around movement discipline. Angular panel cuts keep clear form while preserving comfort for long daily wear scenarios.",
    highlights: [
      "Angular panel construction",
      "Hidden side zip",
      "Stability layer for shape retention",
    ],
    materials: "Technical twill with soft backing",
    fit: "Mid-rise structured fit",
    care: "Dry clean recommended",
    palette: "Graphite / black steel",
    featured: false,
    order: 7,
    primaryGradient:
      "linear-gradient(145deg, #202020 0%, #2d2d2d 50%, #151515 100%)",
    secondaryGradient:
      "linear-gradient(145deg, #4a4030 0%, #c9a84c 37%, #131313 100%)",
  },
  {
    id: "08",
    slug: "signature-cuff",
    title: "Signature Cuff",
    category: "accessories",
    story: "Hard minimal form, polished finish, and discreet logo geometry.",
    descriptionLong:
      "Signature Cuff is a pure accent object for monochrome looks. It introduces a precise reflective edge and reinforces the brand symbol language without loud branding.",
    highlights: [
      "Minimal hard-form profile",
      "Polished outer with brushed inner side",
      "Engraved lynx geometry detail",
    ],
    materials: "Stainless alloy with premium plating",
    fit: "Open adjustable cuff size",
    care: "Store dry, avoid abrasive surfaces",
    palette: "Steel black / muted gold",
    featured: false,
    order: 8,
    primaryGradient:
      "linear-gradient(145deg, #171717 0%, #2b2b2b 43%, #111111 100%)",
    secondaryGradient:
      "linear-gradient(145deg, #ad8f45 0%, #c9a84c 34%, #151515 100%)",
  },
];

export function getProductBySlug(slug: string): ProductCardModel | undefined {
  return productCards.find((item) => item.slug === slug);
}

export function getFeaturedProducts(limit = 4): ProductCardModel[] {
  return productCards
    .filter((item) => item.featured)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .slice(0, limit);
}
