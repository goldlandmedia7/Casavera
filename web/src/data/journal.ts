export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  reading: string;
  excerpt: string;
  body: string[];
  pull?: string;
  faqs?: { q: string; a: string }[];
  relatedServices: { label: string; href: string }[];
  relatedSectors: { label: string; href: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const ARTICLES: Article[] = [
  {
    slug: "luxury-villa-interior-design-dubai-guide",
    title: "Luxury Villa Interior Design in Dubai: A Considered Guide",
    subtitle: "What actually decides whether a villa interior succeeds — before a single finish is chosen.",
    category: "Residential",
    date: "2026-03-02",
    reading: "8 min",
    excerpt:
      "Orientation, flow, servicing and joinery decide villa interiors long before decoration. A practical guide to planning a Dubai villa well.",
    body: [
      "Most villa interiors are decided before decoration begins. Orientation determines which rooms need shading and which can welcome morning light. The stair position decides whether the plan flows or fights. Riser and drainage positions decide how far kitchens and bathrooms can honestly move. Clients who understand these constraints early make better decisions — and spend less revising them later.",
      "The second decision is flow: guest arrival separated from family life, kitchen servicing that never crosses the dining view, bedrooms genuinely retreated from gathering noise. Draw these movements as lines on the plan before choosing a single material. If the lines tangle, no finish will untangle them.",
      "Then comes the palette — and in Gulf light, sampling matters more than moodboards. Travertine, oak, walnut, brass and lime plaster each behave differently under intense daylight and warm evening light. Sample full-size, in the room's orientation, at three times of day. What survives that test will survive the decade.",
      "Finally, joinery carries the interior. Full-height wall systems, dressing rooms dimensioned to real wardrobes, kitchens detailed to servicing reality — these are the surfaces you touch daily. Specify them with unusual care, draw them before procurement, and supervise installation against the drawing rather than the clock.",
    ],
    pull: "If the movement lines tangle on plan, no finish will untangle them.",
    faqs: [
      { q: "Where should a villa budget go first?", a: "Re-planning and servicing honesty first, joinery second, loose decoration last. Structure and services are expensive to revise; cushions are not." },
      { q: "How long does a full villa interior take in Dubai?", a: "Design, approvals and procurement typically run several months before site work, with execution depending on scope. Honest programmes are set after survey — never before." },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Interior Architecture", href: "/services/interior-architecture" },
      { label: "Fit-Out", href: "/services/fit-out" },
    ],
    relatedSectors: [{ label: "Villas", href: "/sectors/villas" }],
    seoTitle: "Villa Interior Design in Dubai — Guide | Casavera",
    seoDescription: "Planning a villa interior in Dubai? Flow, light, servicing and joinery — a considered guide from Casavera Interiors. Read before choosing finishes.",
  },
  {
    slug: "interior-fit-out-vs-interior-design",
    title: "Interior Fit-Out vs Interior Design: What You Are Actually Buying",
    subtitle: "Two different disciplines, one shared failure mode — and how to keep them aligned.",
    category: "Design Process",
    date: "2026-02-10",
    reading: "6 min",
    excerpt:
      "Design defines what the space should be; fit-out is the physical execution. Understanding the boundary saves budgets.",
    body: [
      "Interior design answers: what should this space be? Layouts, materials, lighting, furniture — resolved on paper, sampled in light, visualised honestly. Fit-out answers: how does that intent become physical reality? Demolition, joinery, stone, MEP, painting, installation — sequenced under one programme with supervision throughout.",
      "The classic failure is procurement between the two: a design approved in principle, then value-engineered on site by whoever shouts loudest. The defence is documentation — developed drawings, schedules and specifications closed before site work, with one team accountable for both sides of the boundary.",
      "That is why Casavera keeps design and delivery under one roof. The people who drew the threshold detail supervise it being built. Variations are documented rather than whispered. Handover includes snagging and records rather than keys and silence.",
    ],
    pull: "Design defines the intent; fit-out proves it. One team should answer for both.",
    faqs: [
      { q: "Can you fit out someone else's design?", a: "Selectively, after reviewing drawing completeness and site conditions. We never promise to build what we have not inspected on paper and on site." },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
    ],
    relatedSectors: [
      { label: "Offices", href: "/sectors/offices" },
      { label: "Villas", href: "/sectors/villas" },
    ],
    seoTitle: "Fit-Out vs Interior Design — Explained | Casavera",
    seoDescription: "Fit-out vs interior design explained: scope, documentation and accountability — from Casavera Interiors, Dubai. Know what you are buying.",
  },
  {
    slug: "concept-to-handover-process",
    title: "From Concept to Handover: How an Interior Project Should Move",
    subtitle: "The five stages, what each one protects, and where projects usually go wrong.",
    category: "Design Process",
    date: "2026-01-18",
    reading: "7 min",
    excerpt:
      "Consultation, design, approvals, execution, handover — what each stage protects and the mistakes that skip them.",
    body: [
      "Consultation protects relevance. A good brief captures how you live or work — light sensitivity, hosting patterns, storage truth, acoustic needs — alongside budget, timeline and approval constraints. Projects that skip this stage optimise for photographs instead of days.",
      "Design protects money. Space planning, material direction, developed drawings and visualisations move every expensive decision onto paper, where revision costs little. Approvals then protect legality — developer, community and authority submissions closed before demolition, not negotiated mid-site.",
      "Execution protects intent. Sequenced trades, supervised against coordinated drawings, with documented variations and weekly clarity. Handover protects the future: snagging room by room, styling the final layer, and records you can actually use when something needs maintenance years later.",
    ],
    pull: "Move every expensive decision onto paper, where revision costs little.",
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Renovation", href: "/services/renovation" },
    ],
    relatedSectors: [{ label: "Villas", href: "/sectors/villas" }],
    seoTitle: "Interior Project Process: Concept to Handover | Casavera",
    seoDescription: "How interior projects should move — consultation, design, approvals, execution, handover. Each stage protects something. Casavera Dubai.",
  },
  {
    slug: "choosing-materials-dubai-villa",
    title: "Choosing Materials for a Dubai Villa: Stone, Timber, Light",
    subtitle: "Specify for August, for bare feet, and for the tenth year — not just the handover photograph.",
    category: "Materials",
    date: "2025-12-08",
    reading: "6 min",
    excerpt:
      "Travertine, oak, walnut, brass, plaster — how Gulf sun, sand and daily life should shape specification.",
    body: [
      "Gulf conditions are a specification brief in themselves: intense UV, airborne dust, air-conditioning differentials and outdoor-indoor traffic. Stone should be honed rather than polished where feet land; timber needs stable construction and finishes that tolerate dry interior air; metals should be brushed or living finishes that age rather than chip.",
      "Test assemblies, not swatches. A 20cm sample lies; a full panel of stone beside timber, under the room's actual light, tells the truth. Check thresholds especially — where stone meets timber meets plaster is where villa quality is won or lost.",
      "Finally, plan maintenance into the choice. Oiled timber needs re-oiling; living brass patinas; lime plaster marks and repairs invisibly while harder coatings crack and telegraph. Honest materials with honest care outlast perfect-looking ones with none.",
    ],
    pull: "Specify for August and the tenth year — not the handover photograph.",
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Bespoke Furniture", href: "/services/bespoke-furniture" },
    ],
    relatedSectors: [{ label: "Villas", href: "/sectors/villas" }],
    seoTitle: "Choosing Villa Materials in Dubai | Casavera",
    seoDescription: "Material specification for Dubai villas — stone, timber, brass and plaster for Gulf light and daily life. Specified for August and year ten.",
  },
  {
    slug: "modern-vs-contemporary-villa-interiors",
    title: "Modern vs Contemporary Villa Interiors: A Calm Distinction",
    subtitle: "Two words used interchangeably, two different design logics — and why it matters for your villa.",
    category: "Residential",
    date: "2025-11-14",
    reading: "5 min",
    excerpt:
      "Modern is a historical discipline; contemporary is the present conversation. Knowing which you want sharpens every decision.",
    body: [
      "Modern interiors follow a discipline: honest materials, clear structure, restrained palettes, rooms composed around proportion rather than ornament. It is a century-old language with rules worth respecting — and it ages well in Dubai precisely because it never chased novelty.",
      "Contemporary interiors speak the present: softer curves, mixed periods, warmer minimalism, craft texture against clean architecture. Done well it feels alive and personal; done loosely it dates within years as trends cycle.",
      "Our counsel to villa clients is usually a synthesis: modern bones — proportion, alignment, material honesty — with a contemporary layer of softness that can evolve. Architecture should outlast sofas. Let the permanent layers be disciplined and the changeable layers be expressive.",
    ],
    pull: "Let the permanent layers be disciplined and the changeable layers expressive.",
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Interior Architecture", href: "/services/interior-architecture" },
    ],
    relatedSectors: [{ label: "Villas", href: "/sectors/villas" }],
    seoTitle: "Modern vs Contemporary Villa Interiors | Casavera Journal",
    seoDescription: "Modern vs contemporary villa design — a calm distinction for your Dubai villa decisions. Permanent layers disciplined, changeable expressive.",
  },
  {
    slug: "office-interior-design-principles",
    title: "Office Interior Design: Principles Before Palette",
    subtitle: "Acoustics, daylight, adjacencies — the unglamorous decisions that decide whether an office works.",
    category: "Commercial",
    date: "2025-10-02",
    reading: "6 min",
    excerpt:
      "Plan the work first and the look follows. Workplace principles for teams that need focus and hosting alike.",
    body: [
      "Start with the org chart, not the moodboard. Which teams need quiet, which need collision, how meetings actually run, where clients wait and what they should overhear — nothing. Adjacencies drawn from real rhythms beat any open-plan ideology.",
      "Then engineer the two senses that decide productivity: hearing and sight. Acoustic separation between focus and collaboration, masking where appropriate, tested rather than assumed. Daylight for every desk, glare controlled, with closable rooms for every call that matters.",
      "Only then compose the aesthetic — calm, durable, precise. Boardrooms carry quiet confidence; breakout zones forgive. And programme honestly: phased works, protected occupied zones, commissioning before move-in. An office handed over organised stays organised.",
    ],
    pull: "Plan the work first; the look follows.",
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
    ],
    relatedSectors: [{ label: "Offices", href: "/sectors/offices" }],
    seoTitle: "Office Interior Design Principles | Casavera Journal",
    seoDescription: "Workplace design principles — acoustics, daylight, adjacencies and honest programmes. Plan the work first. Casavera Interiors, Dubai.",
  },
  {
    slug: "restaurant-interior-planning",
    title: "Restaurant Interior Planning: Atmosphere That Survives Service",
    subtitle: "Acoustics, light scenes, servery flow and surfaces that forgive — the four disciplines of dining rooms.",
    category: "Commercial",
    date: "2025-09-05",
    reading: "6 min",
    excerpt:
      "Design the lunch-to-dinner transition, engineer conversation, and specify for the thousandth chair push.",
    body: [
      "Guests decide within minutes whether a room holds them. Acoustics lead — conversation-level warmth that lets tables talk without shouting across them. Absorption hidden in panelling, ceilings and banquettes does the work invisibly.",
      "Light is the second host: bright and honest at lunch, intimate and flattering at dinner, with an explicit scene transition the staff can run in seconds. Test it with food on the table, not on an empty floor.",
      "Behind the scenes, servery flow decides service quality — pass distances, station access, back-of-house routes that never cross the guest's view. And every front-of-house surface must forgive: stain, scrape, steam and nightly cleaning. Beauty that cannot survive service is not hospitality design.",
    ],
    pull: "Beauty that cannot survive service is not hospitality design.",
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Lighting Design", href: "/services/lighting-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
    ],
    relatedSectors: [{ label: "Restaurants", href: "/sectors/restaurants" }],
    seoTitle: "Restaurant Interior Planning Guide | Casavera Journal",
    seoDescription: "Planning restaurant interiors — acoustics, light scenes, flow and durable specification. Design for service reality. Casavera Interiors, Dubai.",
  },
  {
    slug: "bespoke-joinery-interior-architecture",
    title: "Bespoke Joinery in Interior Architecture: Where Quality Lives",
    subtitle: "Thresholds, wall systems, dressing rooms — why the drawing matters more than the machine.",
    category: "Materials",
    date: "2025-08-11",
    reading: "5 min",
    excerpt:
      "Joinery carries the interior you touch daily. Shop drawings, tolerances and installation discipline — explained.",
    body: [
      "Run your hand along a villa and you read its joinery: door-to-panel alignment, shadow gaps that stay true, drawers that close with one finger in year five. This quality lives in shop drawings long before production — every junction dimensioned, every tolerance declared.",
      "Wall systems deserve the discipline first: full-height panels that conceal doors, storage and access hatches read as architecture only when grid, grain and gaps are drawn as one. Dressing rooms follow — hung, folded, shoe and accessory storage dimensioned to real wardrobes rather than catalogue modules.",
      "Then comes installation: acclimatised timber, levelled carcasses, scribed fillers, aligned grain across runs, and lighting commissioned after — never before — final adjustment. Supervise against the drawing and joinery repays the attention daily, for decades.",
    ],
    pull: "Quality lives in the shop drawing long before production.",
    relatedServices: [
      { label: "Bespoke Furniture", href: "/services/bespoke-furniture" },
      { label: "Interior Architecture", href: "/services/interior-architecture" },
    ],
    relatedSectors: [{ label: "Villas", href: "/sectors/villas" }],
    seoTitle: "Bespoke Joinery in Interior Architecture | Casavera Journal",
    seoDescription: "Why bespoke joinery decides interior quality — shop drawings, wall systems and installation discipline. Casavera, Dubai.",
  },
];

export const articleSlugs = ARTICLES.map((a) => a.slug);

export const JOURNAL_CATEGORIES = [
  "All",
  "Residential",
  "Commercial",
  "Materials",
  "Design Process",
];
