export const CATALOG = {
  peer: [
    {
      id: "peer-aurora-chair",
      source: "peer",
      name: "Aurora Lounge Chair",
      dimsCm: { l: 78, w: 74, h: 86 },
      description:
        "A soft-structured lounge chair sourced from a local move-out. Restored upholstery, reinforced frame, and a gentle silhouette that works in calm, low-light rooms.",
      weekPrice: 18,
      monthPrice: 58,
      insurancePerWeek: 2.2,
      transportBase: 24,
      transportPerKm: 1.2,
    },
    {
      id: "peer-zen-low-table",
      source: "peer",
      name: "Zen Low Coffee Table",
      dimsCm: { l: 96, w: 56, h: 34 },
      description:
        "Low-profile table with a matte sealed finish. Minor patina tells its story, while the top stays easy to wipe and camera-ready for minimal setups.",
      weekPrice: 14,
      monthPrice: 44,
      insurancePerWeek: 1.8,
      transportBase: 22,
      transportPerKm: 1.1,
    },
    {
      id: "peer-moss-shelf",
      source: "peer",
      name: "Moss Modular Shelf",
      dimsCm: { l: 112, w: 32, h: 148 },
      description:
        "A modular shelf unit with flexible bays. Works as a room divider or a compact library wall. Refurbished and leveled for stability.",
      weekPrice: 22,
      monthPrice: 70,
      insurancePerWeek: 2.6,
      transportBase: 28,
      transportPerKm: 1.3,
    },
  ],
  official: [
    {
      id: "official-arc-sofa",
      source: "official",
      name: "ARC 2-Seat Sofa (Official)",
      dimsCm: { l: 168, w: 92, h: 80 },
      description:
        "Official-grade sofa designed for fast delivery and repeat rentals. Durable weave, stain-resistant finish, and supportive seat depth for everyday comfort.",
      weekPrice: 34,
      monthPrice: 108,
      insurancePerWeek: 3.4,
      transportBase: 34,
      transportPerKm: 1.6,
      buyNowPrice: 499,
    },
    {
      id: "official-vault-desk",
      source: "official",
      name: "VAULT Work Desk (Official)",
      dimsCm: { l: 120, w: 60, h: 74 },
      description:
        "A clean, stable work surface for apartments and studios. Cable pass-through, rounded edges, and neutral tone for calm productivity.",
      weekPrice: 20,
      monthPrice: 62,
      insurancePerWeek: 2.4,
      transportBase: 26,
      transportPerKm: 1.2,
      buyNowPrice: 229,
    },
    {
      id: "official-halo-bed",
      source: "official",
      name: "HALO Bed Frame (Official)",
      dimsCm: { l: 208, w: 152, h: 92 },
      description:
        "A quiet statement bed frame with strong joinery. Designed for easy assembly, stable support, and balanced proportions under warm lighting.",
      weekPrice: 38,
      monthPrice: 120,
      insurancePerWeek: 3.8,
      transportBase: 40,
      transportPerKm: 1.8,
      buyNowPrice: 579,
    },
  ],
};

export const SCENES = [
  {
    id: "dark-japandi",
    name: "Dark Japandi",
    tagline: "Low contrast, natural textures, intentional negative space.",
    chips: ["Quiet lighting", "Textured woods", "Soft edges", "Matte black accents"],
    picks: ["official-arc-sofa", "peer-zen-low-table", "peer-aurora-chair"],
  },
  {
    id: "moody-zen",
    name: "Moody Zen",
    tagline: "Deep tones with a calm center. Minimal, but not cold.",
    chips: ["Stone hues", "Warm shadows", "Simple geometry", "Breathing room"],
    picks: ["peer-moss-shelf", "official-vault-desk", "peer-zen-low-table"],
  },
  {
    id: "modern-industrial",
    name: "Modern Industrial",
    tagline: "Clean lines, sturdy function, subtle grit.",
    chips: ["Steel accents", "Grid layouts", "High utility", "Easy maintenance"],
    picks: ["official-vault-desk", "peer-moss-shelf", "official-arc-sofa"],
  },
];

export function getProductById(id) {
  for (const p of [...CATALOG.peer, ...CATALOG.official]) {
    if (p.id === id) return p;
  }
  return null;
}

