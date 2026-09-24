// Project archive.
// Honesty rule: entries describe scope and approach genuinely.
// Imagery is an honest CSS concept visual — never presented as project photography.
// Full photography is documented "on request" rather than fabricated.

export interface Project {
  slug: string;
  title: string;
  location: string;
  category: string[];
  year: string;
  scope: string;
  status: string;
  summary: string;
  brief: string;
  concept: string[];
  materials: string[];
  outcome: string;
  services: { label: string; href: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "private-residence-emirates-hills",
    title: "Private Residence",
    location: "Emirates Hills",
    category: ["Residential", "Villas", "Interior Design", "Fit-Out"],
    year: "2026",
    scope: "Full villa interior architecture, joinery and turnkey fit-out",
    status: "Selected work — full documentation on request",
    summary:
      "A family villa re-planned around daylight and gathering — calm stone and timber interiors with fully coordinated joinery, delivered turnkey.",
    brief:
      "The clients asked for a house that gathers well and retreats quietly: generous family flow, a kitchen that serves both daily life and hosting, bedrooms as true retreats, and outdoor rooms used most of the year.",
    concept: [
      "Re-proportion the ground floor around a single calm axis — arrival, living, dining, terrace.",
      "Absorb storage, doors and services into full-height wall architecture.",
      "Carry one material palette inside to outside so the villa reads as a whole.",
    ],
    materials: ["Warm travertine", "Natural oak", "Walnut accents", "Brushed brass", "Lime plaster", "Linen and wool textiles"],
    outcome:
      "A villa where the architecture does the quiet work — aligned thresholds, concealed servicing and light that carries the day. Handed over snagged, styled and documented.",
    services: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Interior Architecture", href: "/services/interior-architecture" },
      { label: "Fit-Out", href: "/services/fit-out" },
    ],
    seoTitle: "Private Villa Interior, Emirates Hills | Casavera Work",
    seoDescription: "Selected villa work in Emirates Hills — interior architecture, joinery and turnkey delivery by Casavera Interiors. Full documentation on request.",
  },
  {
    slug: "executive-office-business-bay",
    title: "Executive Office",
    location: "Business Bay",
    category: ["Commercial", "Offices", "Interior Design", "Fit-Out"],
    year: "2025",
    scope: "Workplace design and turnkey office fit-out",
    status: "Selected work — full documentation on request",
    summary:
      "A leadership workplace planned around focus and hosting — acoustic discipline, daylight for desks and a boardroom composed to carry trust.",
    brief:
      "The brief asked for an office that works as hard as its team: quiet focus rooms, a client-facing suite, and a programme the business could plan around without downtime surprises.",
    concept: [
      "Zone noisy and quiet explicitly — servery and collaboration buffered from focus.",
      "Give every desk daylight; give every call a closable door.",
      "Compose the boardroom as the brand's quietest, most confident room.",
    ],
    materials: ["Oak wall systems", "Stone reception", "Acoustic fabric panels", "Brass detailing", "Layered task and accent light"],
    outcome:
      "Handed over to programme with documented systems — an office that helps people think and clients trust what they see.",
    services: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Lighting Design", href: "/services/lighting-design" },
    ],
    seoTitle: "Executive Office Fit-Out, Business Bay | Casavera Work",
    seoDescription: "Selected office work in Business Bay — workplace design and turnkey fit-out by Casavera Interiors. Handed over to programme, documented.",
  },
  {
    slug: "boutique-retail-city-walk",
    title: "Boutique Retail",
    location: "City Walk",
    category: ["Commercial", "Retail", "Interior Design", "Fit-Out"],
    year: "2025",
    scope: "Boutique interior, display joinery and lighting",
    status: "Selected work — full documentation on request",
    summary:
      "A boutique composed to slow footsteps — threshold, vitrine rhythm and fitting rooms detailed for product light and daily trade.",
    brief:
      "Slow the passer-by, hold attention on product, and make fitting rooms the best-lit rooms in the store. Delivery phased to protect the opening date.",
    concept: [
      "Choreograph entry, browse, fit and till in plan and section.",
      "Tune accent light to material — fabric, metal and glass each lit on purpose.",
      "Detail every touchpoint for daily abuse: corners, kicks, hinges, handles.",
    ],
    materials: ["Limed oak bays", "Stone plinths", "Brass vitrine frames", "Soft fitting-room light", "Durable matte finishes"],
    outcome:
      "Commissioned before stock landed — joinery, light and services proven, opening date protected.",
    services: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Lighting Design", href: "/services/lighting-design" },
    ],
    seoTitle: "Boutique Retail Interior, City Walk | Casavera Work",
    seoDescription: "Selected retail work at City Walk — boutique design, display joinery and lighting by Casavera Interiors. Commissioned before stock landed.",
  },
  {
    slug: "penthouse-interior-dubai-marina",
    title: "Penthouse Interior",
    location: "Dubai Marina",
    category: ["Residential", "Apartments", "Interior Design", "Furniture"],
    year: "2025",
    scope: "Penthouse re-planning, joinery and styling",
    status: "Selected work — full documentation on request",
    summary:
      "A penthouse opened to its view — kitchen and living merged within tower rules, terrace composed as an outdoor room.",
    brief:
      "Open the plan to the horizon without fighting the tower: merge living and kitchen where risers allow, absorb clutter into wall systems, and make the terrace usable most evenings of the year.",
    concept: [
      "Verify tower permissions first; design only what is buildable.",
      "One wall-architecture language across living, kitchen and halls.",
      "Terrace as outdoor room — shade, planting, water-quiet light.",
    ],
    materials: ["Smoked oak", "Honed stone", "Bronze-tone metal", "Bouclé and linen", "Terrace timber deck"],
    outcome:
      "A tower home that feels like a villa in the sky — calm, stored, lit for evening, approved and documented throughout.",
    services: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Interior Architecture", href: "/services/interior-architecture" },
      { label: "Bespoke Furniture", href: "/services/bespoke-furniture" },
    ],
    seoTitle: "Penthouse Interior, Dubai Marina | Casavera Work",
    seoDescription: "Selected penthouse work in Dubai Marina — re-planning, joinery and styling by Casavera Interiors. Calm, stored and approved throughout.",
  },
  {
    slug: "restaurant-interior-jumeirah",
    title: "Restaurant Interior",
    location: "Jumeirah",
    category: ["Commercial", "Restaurants", "Interior Design", "Fit-Out"],
    year: "2024",
    scope: "Dining room design, kitchen coordination and fit-out",
    status: "Selected work — full documentation on request",
    summary:
      "A dining room that seats the menu — acoustic warmth, lunch-to-dinner light and a servery flow the kitchen trusts.",
    brief:
      "Carry the cuisine's story in material and light, turn tables without rushing guests, and survive nightly service with surfaces that forgive.",
    concept: [
      "Tune acoustics first — guests stay for dessert where they can talk.",
      "Design the noon-to-evening light transition as an explicit scene.",
      "Specify every dining-room surface for stain, scrape and steam.",
    ],
    materials: ["Oiled walnut", "Tadelakt-style plaster", "Brass screens", "Leather banquettes", "Dimmable dining light"],
    outcome:
      "A room the operators trust at full service — flow proven, light scenes labelled, finishes holding their nerve.",
    services: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Lighting Design", href: "/services/lighting-design" },
    ],
    seoTitle: "Restaurant Interior, Jumeirah | Casavera Work",
    seoDescription: "Selected restaurant work in Jumeirah — dining atmosphere, kitchen coordination and fit-out by Casavera. A room operators trust at service.",
  },
  {
    slug: "majlis-and-family-villa-jumeirah",
    title: "Majlis & Family Villa",
    location: "Jumeirah",
    category: ["Residential", "Villas", "Interior Design", "Furniture"],
    year: "2024",
    scope: "Majlis, family living and dressing joinery",
    status: "Selected work — full documentation on request",
    summary:
      "Hosting and family life held in balance — a formal majlis with quiet grandeur beside warm, hard-working family rooms.",
    brief:
      "Honour hospitality tradition in the majlis while making the rest of the house effortless for children, grandparents and daily life — with dressing and storage joinery dimensioned to real wardrobes.",
    concept: [
      "Give the majlis symmetry, height and crafted light; give family rooms softness and forgiveness.",
      "Separate guest arrival from family circulation cleanly.",
      "Dimension every wardrobe to folded, hung and shoe reality.",
    ],
    materials: ["Walnut panelling", "Carved plaster detail", "Silk-touch fabrics", "Stone thresholds", "Custom dressing systems"],
    outcome:
      "A house that hosts with grace and lives with ease — formal where it should be, forgiving where it must be.",
    services: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Bespoke Furniture", href: "/services/bespoke-furniture" },
      { label: "Renovation", href: "/services/renovation" },
    ],
    seoTitle: "Majlis & Family Villa, Jumeirah | Casavera Work",
    seoDescription: "Selected villa work in Jumeirah — majlis, family living and bespoke joinery by Casavera Interiors. Hosting with grace, living with ease.",
  },
];

export const projectSlugs = PROJECTS.map((p) => p.slug);

export const WORK_CATEGORIES = [
  "All",
  "Residential",
  "Villas",
  "Apartments",
  "Commercial",
  "Offices",
  "Retail",
  "Restaurants",
  "Interior Design",
  "Fit-Out",
  "Furniture",
];
