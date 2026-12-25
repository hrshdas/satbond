export type Product = {
  tab: string
  name: string
  description: string
  packs?: string[]
  uses: string[]
  images: [string, string][]
  primaryImage?: [string, string]
  packImages?: Record<string, string>
  note?: string
}

export const PRODUCTS: Product[] = [
  {
    tab: "V7 Multi Purpose",
    name: "V7 Multi Purpose",
    primaryImage: ["v7-hero", "20 ml yellow-cap bottle and V7 box"],
    description:
      "One Drop Instant Adhesive bonds in seconds. The precision nozzle helps control each drop for strong, water-resistant bonds across different materials.",
    packs: ["20 ml · ₹90", "50 ml · ₹195"],
    uses: ["Wood", "Plastic", "Metal", "Rubber", "Leather", "Ceramic"],
    note: "For industrial use only. Store below 20°C. Use in a well-ventilated area and keep out of reach of children.",
    images: [
      ["v7-red-cap", "20 ml · Red cap"],
      ["v7-black-cap", "20 ml · Black cap"],
      ["v7-yellow-cap", "20 ml · Yellow cap"],
      ["v7-large", "50 ml"],
    ],
  },
  {
    tab: "Blue · No Whiteness",
    name: "V7 No Whiteness",
    description:
      "Choose the blue pack for joints where a white residue would show. This fast-acting cyanoacrylate adhesive forms a strong bond in seconds with a single drop.",
    uses: ["Visible joints", "Industrial bonding"],
    note: "For industrial use only.",
    images: [["no-whiteness", "Blue and white V7 instant glue packaging"]],
  },
  {
    tab: "Red · Multi Purpose",
    name: "Multi Purpose Red",
    description:
      "The red-label One Drop Instant Adhesive is a fast-acting cyanoacrylate for strong, long-lasting industrial bonds.",
    packs: ["8 ml", "10 ml", "12 ml", "15 ml", "20 ml", "50 ml"],
    uses: [
      "Woodworking",
      "Jewellery fixing",
      "Footwear",
      "Automotive",
      "Industrial assembly",
    ],
    note: "50 ml MRP ₹145. For industrial use only. Store below 20°C and keep out of reach of children.",
    images: [["red", "Red SATBOND label and yellow cap, 50 ml"]],
  },
  {
    tab: "Gel Adhesive",
    name: "Instant Gel Adhesive",
    description:
      "The non-drip gel stays in place while you fit furniture panels. It bonds laminates to MDF in seconds and works indoors and outdoors.",
    packs: ["20 ml"],
    uses: ["Furniture", "Laminates", "MDF"],
    images: [["gel-adhesive", "Non-drip gel with laminate samples"]],
  },
  {
    tab: "HV Gel",
    name: "HV Gel Glue",
    description:
      "A high-viscosity adhesive for woodworking. The thick gel gives you control when bonding boards and decorative laminates and sets quickly for a lasting hold.",
    packs: ["20 g", "50 g", "125 g", "250 g"],
    uses: ["MDF", "Sunmica", "Plywood", "Particle board", "Wood"],
    images: [
      ["hv-gel", "Wood applications"],
      ["gel-sizes", "Pack sizes"],
    ],
    note: "Diksha Trader · dikshatrader@gmail.com · Also listed on IndiaMART",
  },
  {
    tab: "Woodfill",
    name: "Woodfill",
    description:
      "A fast-setting wood filler for repairing cracks and gaps in furniture. Fill the gap, smooth the filler evenly, then sand after it sets for a smooth finish.",
    packs: ["50 ml · ₹200"],
    uses: ["Wood", "Furniture", "Cracks and gaps"],
    images: [["woodfill", "Woodfill bottle and four illustrated repair steps"]],
  },
  {
    tab: "Spray Activator",
    name: "Spray Activator",
    description:
      "This pump spray speeds up adhesive bonding on production lines and in professional workshops. For industrial use only.",
    packs: ["100 ml"],
    uses: ["Adhesive activation", "Production lines", "Industrial repairs"],
    images: [["/spray-activator.png", "100 ml pump spray"]],
  },
  {
    tab: "Adhesive Remover",
    name: "Adhesive Remover",
    description:
      "A fast-acting spray that breaks down instant adhesive and helps remove glue residue and stains from work surfaces.",
    packs: ["125 ml"],
    uses: ["Wood", "Metal", "Plastic", "Glass", "Ceramic"],
    images: [["/adhesive-remover.png", "125 ml spray bottle"]],
  },
  {
    tab: "Nail Glue",
    name: "Nail Glue",
    description: "This instant nail adhesive bonds quickly and dries clear. Its lightweight formula provides a strong, long-lasting hold for artificial nails, nail tips, nail art and repairs.",
    packs: ["20 g", "2 g"],
    uses: ["Artificial nails", "Nail tips", "Nail art", "Nail repairs"],
    images: [["nail-glue-20g", "20 g bottle"], ["nail-glue-2g", "2 g pack"]],
    packImages: { "20 g": "nail-glue-20g", "2 g": "nail-glue-2g" },
  },
]

export function imageUrl(file: string) {
  return file.startsWith("/") ? file : `/products/${file}.png`
}
