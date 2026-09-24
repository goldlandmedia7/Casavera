export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  intro: string[];
  capabilities: { title: string; text: string }[];
  approach: string[];
  faqs: ServiceFaq[];
  relatedSectors: { label: string; href: string }[];
  relatedServices: { label: string; href: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: Service[] = [
  {
    slug: "interior-design",
    title: "Interior Design",
    short: "Considered interiors for villas, apartments, offices, retail and hospitality across Dubai.",
    intro: [
      "Casavera's interior design work begins with how a space will be lived in — morning light, circulation, storage, acoustics — and only then moves to form and finish. Every scheme is drawn, sampled and visualised before anything is procured.",
      "We design for Gulf conditions: daylight control, durable stone and timber specification, and joinery detailed for real tolerances. The result is interiors that feel calm on day one and age gracefully.",
    ],
    capabilities: [
      { title: "Space planning & layouts", text: "Furniture-grade plans that resolve circulation, storage and servicing before decoration begins." },
      { title: "Concept & mood direction", text: "A clear material and lighting narrative — travertine, oak, walnut, brass, lime plaster — sampled in real light." },
      { title: "Developed design & 3D visualisation", text: "Elevations, joinery intent drawings and visualisations so decisions are made with full information." },
      { title: "Material & FF&E specification", text: "Stone, timber, fabrics, lighting and loose furniture scheduled, sourced and coordinated." },
      { title: "Styling & handover", text: "Final layering, art placement and styling so the space reads finished the day you move in." },
    ],
    approach: [
      "Liveability first — plan the day, then the room.",
      "Sample everything in daylight, not only on screen.",
      "Detail joinery early; it carries the whole interior.",
      "Coordinate lighting with finishes from the start.",
    ],
    faqs: [
      { q: "What is the difference between interior design and fit-out?", a: "Design defines what the space should be — layouts, materials, lighting and furniture. Fit-out is the physical execution of that design on site. Casavera offers both under one team, so the design intent survives construction." },
      { q: "Do you handle approvals?", a: "Yes. Developer, community and authority submissions are prepared and coordinated as part of the design package before site work begins." },
      { q: "Can you work with our existing furniture?", a: "Where pieces are worth keeping, we design around them. Where they fight the architecture, we say so honestly and propose alternatives." },
    ],
    relatedSectors: [
      { label: "Villas", href: "/sectors/villas" },
      { label: "Apartments & Penthouses", href: "/sectors/apartments" },
      { label: "Offices", href: "/sectors/offices" },
    ],
    relatedServices: [
      { label: "Interior Architecture", href: "/services/interior-architecture" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Bespoke Furniture", href: "/services/bespoke-furniture" },
    ],
    seoTitle: "Interior Design Company in Dubai | Casavera Interiors",
    seoDescription: "Luxury interior design in Dubai for villas, apartments, offices, retail and hospitality — concept to handover by one accountable team.",
  },
  {
    slug: "interior-architecture",
    title: "Interior Architecture",
    short: "The structural thinking behind beautiful rooms — proportion, openings, staircases, panelling and light.",
    intro: [
      "Interior architecture is where Casavera does its most durable work: re-proportioning rooms, opening walls where structure allows, aligning doors and panels, integrating services invisibly.",
      "This discipline sits between architecture and decoration. It is invisible when done well — rooms simply feel right, because the bones were resolved before the finishes.",
    ],
    capabilities: [
      { title: "Re-planning & structural intent", text: "Opening plans, ceiling heights and sightlines resolved with the building's logic, not against it." },
      { title: "Staircases, openings & thresholds", text: "The moments that define how a space moves — detailed and proportioned, not left to site improvisation." },
      { title: "Wall architecture & panelling", text: "Stone, timber and plaster wall systems that conceal doors, storage and services." },
      { title: "Bathroom & kitchen architecture", text: "Wet areas planned around drainage, waterproofing and servicing realities from the first sketch." },
      { title: "Services integration", text: "AC, lighting, audio and access panels absorbed into the architecture instead of applied onto it." },
    ],
    approach: [
      "Proportion before palette.",
      "Conceal services in the architecture, not behind it.",
      "Detail thresholds — where materials meet is where quality shows.",
    ],
    faqs: [
      { q: "Do I need interior architecture or just interior design?", a: "If walls move, ceilings change, bathrooms relocate or services need re-routing, you need interior architecture first. Pure decoration without it rarely lasts. We assess this honestly at consultation." },
      { q: "Can you coordinate with the base-build architect?", a: "Yes — we prepare coordinated intent drawings and work with structural and MEP engineers where the scope requires it." },
    ],
    relatedSectors: [
      { label: "Villas", href: "/sectors/villas" },
      { label: "Apartments & Penthouses", href: "/sectors/apartments" },
    ],
    relatedServices: [
      { label: "Architecture", href: "/services/architecture" },
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Joinery", href: "/services/bespoke-furniture" },
    ],
    seoTitle: "Interior Architecture Dubai | Casavera Interiors",
    seoDescription: "Interior architecture in Dubai — re-planning, proportion, wall systems, staircases and services integration by Casavera Interiors.",
  },
  {
    slug: "architecture",
    title: "Architecture",
    short: "Residential and commercial architecture with a builder's understanding of how drawings become buildings.",
    intro: [
      "Casavera's architectural work concentrates where we can stay accountable: villas, residential buildings and commercial interiors with a strong architectural component — facades, entrances, courtyards and the relationship between inside and outside.",
      "We design with construction in mind: orientation for Gulf sun, massing that shades itself, materials that weather honestly, and details a site team can actually build.",
    ],
    capabilities: [
      { title: "Villa architecture", text: "New villas and major alterations — massing, facade composition, courtyard and landscape relationships." },
      { title: "Facade & exterior design", text: "Stone, plaster and screen facades composed for daylight, privacy and longevity." },
      { title: "Residential & commercial blocks", text: "Architectural concepts and coordination for apartment and mixed-use interiors-led buildings." },
      { title: "Architectural visualisation", text: "Honest visualisations tied to specified materials — what you approve is what gets built." },
      { title: "Authority coordination", text: "Drawings and documentation prepared for Dubai approvals processes." },
    ],
    approach: [
      "Design for sun first — shade is the Gulf's first material.",
      "Compose inside and outside together, never separately.",
      "Detail what the site can build, then supervise it.",
    ],
    faqs: [
      { q: "Do you design new-build villas?", a: "Yes — villa architecture including massing, facades, interior architecture and landscape relationships, delivered with the same team through fit-out." },
      { q: "Can you redesign an existing villa facade?", a: "Often yes, subject to structure and authority requirements. We assess feasibility at consultation before proposing anything." },
    ],
    relatedSectors: [
      { label: "Villas", href: "/sectors/villas" },
      { label: "Hospitality", href: "/sectors/hospitality" },
    ],
    relatedServices: [
      { label: "Interior Architecture", href: "/services/interior-architecture" },
      { label: "Landscape Design", href: "/services/landscape-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
    ],
    seoTitle: "Villa Architecture Company in Dubai | Casavera",
    seoDescription: "Architectural design in Dubai — villas, facades, residential and commercial architecture coordinated through to delivery.",
  },
  {
    slug: "fit-out",
    title: "Interior Fit-Out",
    short: "Turnkey execution — joinery, finishes, MEP coordination and handover by one responsible team.",
    intro: [
      "Fit-out is where designs survive or die. Casavera's in-house delivery covers joinery, gypsum and wall systems, stone and tiling, painting, MEP coordination, lighting installation and final styling — sequenced under one programme.",
      "Because the same studio that drew the space supervises the site, discrepancies are resolved against design intent, not convenience. Clients get weekly clarity, documented variations and a proper snagged handover.",
    ],
    capabilities: [
      { title: "Turnkey delivery", text: "Single-point responsibility from approved drawings to styled handover." },
      { title: "Custom joinery production", text: "Wardrobes, kitchens, wall systems, doors and loose pieces built to detailed shop drawings." },
      { title: "Finishes — stone, plaster, paint, flooring", text: "Material execution by trades sequenced and supervised, with protection and QA throughout." },
      { title: "MEP coordination", text: "AC, electrical, plumbing and smart-home first- and second-fix coordinated with finishes — no clashes left for site day." },
      { title: "Snagging & documented handover", text: "Room-by-room snag lists, rectification and an O&M-style handover pack." },
    ],
    approach: [
      "No site work before coordinated drawings and approvals.",
      "Sequence trades so finishes are never reworked.",
      "Supervise against the drawing, not against the clock alone.",
    ],
    faqs: [
      { q: "How much planning does a fit-out need before site work?", a: "More than most clients expect: developed drawings, specifications, authority approvals and long-lead procurement should be closed before demolition. Rushing to site is the most expensive way to build." },
      { q: "Do you take over half-finished projects?", a: "Selectively. We survey what exists, document the true state honestly, then propose a completion scope. We never promise to rescue what we have not inspected." },
      { q: "Who handles MEP?", a: "We coordinate licensed MEP works within the fit-out scope and integrate them with joinery, ceilings and finishes." },
    ],
    relatedSectors: [
      { label: "Offices", href: "/sectors/offices" },
      { label: "Retail", href: "/sectors/retail" },
      { label: "Restaurants", href: "/sectors/restaurants" },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Renovation", href: "/services/renovation" },
      { label: "Bespoke Furniture", href: "/services/bespoke-furniture" },
    ],
    seoTitle: "Fit-Out Company in Dubai | Casavera Interiors",
    seoDescription: "Turnkey interior fit-out in Dubai — joinery, finishes, MEP coordination, snagging and handover by one accountable Dubai team.",
  },
  {
    slug: "bespoke-furniture",
    title: "Bespoke Furniture & Joinery",
    short: "Furniture and joinery drawn for the room — not chosen from a catalogue and hoped into place.",
    intro: [
      "Casavera designs and coordinates bespoke furniture and architectural joinery: wardrobes, dressing rooms, kitchens, wall systems, tables, beds, TV walls and panelling — each piece dimensioned to its room.",
      "This is a design-and-craft system, not a shop. Pieces are drawn, prototyped in shop drawings, produced and installed by coordinated makers, then finished and styled in place.",
    ],
    capabilities: [
      { title: "Dressing rooms & wardrobes", text: "Full-height systems planned around real wardrobes — folded, hung, shoe and accessory storage dimensioned honestly." },
      { title: "Kitchens", text: "Layouts, tall units, stone and hardware coordinated with servicing and lighting." },
      { title: "Wall systems & panelling", text: "Timber, stone and lacquer wall architecture with concealed doors and storage." },
      { title: "Tables, beds & loose pieces", text: "Key pieces drawn to the room's scale and produced to specification." },
      { title: "Curtains, lighting & styling layers", text: "The soft and luminous layers that make joinery read finished." },
    ],
    approach: [
      "Dimension to the body and the room — never to a catalogue.",
      "Shop drawings before production, always.",
      "Install, align, light, then style.",
    ],
    faqs: [
      { q: "Is this a furniture shop?", a: "No. We design and coordinate bespoke pieces for our interior and fit-out projects rather than selling off-the-shelf furniture." },
      { q: "Can you match existing joinery?", a: "We assess timber, finish and construction honestly. Close matching is sometimes possible; invisible matching of aged timber rarely is — we will tell you which before you commit." },
    ],
    relatedSectors: [
      { label: "Villas", href: "/sectors/villas" },
      { label: "Apartments & Penthouses", href: "/sectors/apartments" },
      { label: "Hospitality", href: "/sectors/hospitality" },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Lighting Design", href: "/services/lighting-design" },
    ],
    seoTitle: "Bespoke Furniture & Joinery Dubai | Casavera",
    seoDescription: "Bespoke furniture and architectural joinery in Dubai — dressing rooms, kitchens, wall systems and crafted pieces drawn for the room.",
  },
  {
    slug: "renovation",
    title: "Renovation",
    short: "Honest transformation of existing villas and apartments — surveyed first, promised second.",
    intro: [
      "Renovation in Dubai means working with what exists: structure, services, waterproofing and community rules. Casavera surveys before proposing, documents the true state, then designs a scope the building can accept.",
      "From single-room refreshes to full villa strip-outs, the discipline is the same — design the end state completely, sequence the works, protect what stays, and hand over snagged.",
    ],
    capabilities: [
      { title: "Survey & feasibility", text: "Measured surveys and condition assessment before any design commitment." },
      { title: "Full-home renovation", text: "Re-planning, services renewal, finishes and joinery as one coordinated scope." },
      { title: "Kitchen & bathroom renewal", text: "Wet-area works with proper waterproofing, drainage and servicing — never cosmetic cover-ups." },
      { title: "Facade & outdoor renewal", text: "Exterior refresh coordinated with interiors where the architecture demands it." },
      { title: "Occupied-home phasing", text: "Where clients must stay in residence, works are phased and protected with unusual care." },
    ],
    approach: [
      "Survey honestly; promise only what the building allows.",
      "Renew services where finishes are opened — once, properly.",
      "Protect, phase, document.",
    ],
    faqs: [
      { q: "Can you renovate while we live in the villa?", a: "Sometimes, with phasing and protection. We assess dust, services shutdowns and access honestly at survey — comfort during works is part of the plan, not an afterthought." },
      { q: "What about hidden problems?", a: "Every renovation carries unknowns. We carry explicit contingencies, open up early, and report findings with options and costs — never silent patch-overs." },
    ],
    relatedSectors: [
      { label: "Villas", href: "/sectors/villas" },
      { label: "Apartments & Penthouses", href: "/sectors/apartments" },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Joinery", href: "/services/bespoke-furniture" },
    ],
    seoTitle: "Villa & Apartment Renovation Dubai | Casavera Interiors",
    seoDescription: "Renovation in Dubai — surveyed, designed and delivered villa and apartment renewals by one accountable team, from survey to snagged handover.",
  },
  {
    slug: "lighting-design",
    title: "Lighting Design",
    short: "Light as architecture — layers that shape mood, material and the way rooms are used after dark.",
    intro: [
      "Casavera treats lighting as part of the architecture, not an accessory schedule. Ambient, task and accent layers are composed with the finishes — so travertine glows, timber reads warm, and glare never lands where people sit.",
      "Every scheme considers Gulf daylight first: shading, orientation and dimming scenes that carry a room from harsh noon to quiet evening.",
    ],
    capabilities: [
      { title: "Daylight strategy", text: "Shading, glazing and interior reflectance composed before a single fitting is chosen." },
      { title: "Layered artificial light", text: "Architectural downlighting, concealed linear, decorative and task layers on considered scenes." },
      { title: "Facade & landscape light", text: "Exterior layers that give villas depth after dark without light pollution." },
      { title: "Controls & scenes", text: "Simple, labelled scenes — arrival, dining, work, night — that people actually use." },
    ],
    approach: [
      "Daylight first, fittings second.",
      "Light the surfaces, not the ceiling grid.",
      "Scenes must be usable by a guest in ten seconds.",
    ],
    faqs: [
      { q: "Is lighting design a separate service?", a: "It is woven into our interior and architecture scopes, and available as a focused commission where a project needs only the lighting layer resolved." },
    ],
    relatedSectors: [
      { label: "Villas", href: "/sectors/villas" },
      { label: "Restaurants", href: "/sectors/restaurants" },
      { label: "Hospitality", href: "/sectors/hospitality" },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Architecture", href: "/services/architecture" },
      { label: "Fit-Out", href: "/services/fit-out" },
    ],
    seoTitle: "Lighting Design Dubai | Architectural Light — Casavera",
    seoDescription: "Architectural lighting design in Dubai — daylight strategy, layered schemes and controls composed with the architecture.",
  },
  {
    slug: "landscape-design",
    title: "Landscape & Outdoor Living",
    short: "Courtyards, terraces and gardens composed as rooms — shade, water, planting and light.",
    intro: [
      "In Dubai, outdoor space is architecture. Casavera composes courtyards, terraces and gardens with the villa — shade structures, outdoor kitchens, water, planting palettes for the climate, and lighting that carries the composition into evening.",
      "Planting is specified for heat, wind and maintenance reality; hardscape for barefoot comfort and honest ageing.",
    ],
    capabilities: [
      { title: "Courtyard & terrace composition", text: "Outdoor rooms with shade, seating and servicing resolved like interiors." },
      { title: "Pools & water", text: "Pool edges, decks and water features coordinated with architecture and light." },
      { title: "Planting for the Gulf", text: "Palettes that survive August and still read soft — with honest maintenance guidance." },
      { title: "Outdoor kitchens & majlis", text: "Cooking, gathering and quiet sitting composed for real use patterns." },
      { title: "Landscape lighting", text: "Uplight, path and water light layered for depth after dark." },
    ],
    approach: [
      "Shade first — comfort decides whether outdoor rooms are used.",
      "Specify for August, not for the handover photograph.",
      "Light water and canopy; let the rest fall quiet.",
    ],
    faqs: [
      { q: "Do you maintain gardens?", a: "We hand over with a clear maintenance guide and coordinate establishment-period care. Ongoing maintenance is arranged with specialist partners we trust." },
    ],
    relatedSectors: [{ label: "Villas", href: "/sectors/villas" }],
    relatedServices: [
      { label: "Architecture", href: "/services/architecture" },
      { label: "Lighting Design", href: "/services/lighting-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
    ],
    seoTitle: "Landscape Design Dubai | Casavera Interiors",
    seoDescription: "Landscape and outdoor living design in Dubai — courtyards, terraces, pools, planting and light. Designed for shade and evening use.",
  },
];

export const serviceSlugs = SERVICES.map((s) => s.slug);
