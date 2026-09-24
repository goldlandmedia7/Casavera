export interface Sector {
  slug: string;
  title: string;
  short: string;
  intro: string[];
  focus: { title: string; text: string }[];
  considerations: string[];
  faqs: { q: string; a: string }[];
  relatedServices: { label: string; href: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const SECTORS: Sector[] = [
  {
    slug: "villas",
    title: "Villa Design & Architecture",
    short: "Private villas composed inside and out — architecture, interiors, landscape and delivery by one team.",
    intro: [
      "A villa is the most complete commission Casavera takes: architecture and interiors drawn together, landscape composed as rooms, light carried from noon into evening. The disciplines never separate — the facade, the stair, the kitchen and the courtyard are one conversation.",
      "We work across Dubai's villa districts, designing for family life as it is actually lived: arrival, cooking, gathering, retreat, staff and service flows, and the quiet luxury of everything serviced invisibly.",
    ],
    focus: [
      { title: "New villas & major alterations", text: "Massing, facades and full interior architecture delivered through fit-out." },
      { title: "Family flow", text: "Majlis and living zones, kitchen servicing, bedrooms as retreats, staff routes that never cross guests." },
      { title: "Courtyard & pool living", text: "Outdoor rooms with shade, water and planting composed with the plan." },
      { title: "Dressing, kitchen & wet areas", text: "The hard-working core — dimensioned joinery, honest servicing, durable stone." },
    ],
    considerations: [
      "Orientation and shade decide comfort before any finish is chosen.",
      "Community and authority approvals shape massing — verify early.",
      "Services renewal during renovation is cheaper once than twice.",
      "Specify stone and timber for Gulf heat, not catalogue light.",
    ],
    faqs: [
      { q: "Do you design the villa and build it?", a: "Yes — architecture, interiors, landscape intent and turnkey fit-out can all sit with one Casavera team, so nothing is lost between drawing and site." },
      { q: "Can you work with our architect's shell?", a: "Yes. We take approved shells and resolve everything inside — and at the threshold — with the base build coordinated, not fought." },
    ],
    relatedServices: [
      { label: "Architecture", href: "/services/architecture" },
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Landscape & Outdoor Living", href: "/services/landscape-design" },
    ],
    seoTitle: "Villa Design & Architecture Dubai | Casavera",
    seoDescription: "Villa design in Dubai — architecture, interiors, landscape and turnkey delivery composed as one team by Casavera Interiors.",
  },
  {
    slug: "apartments",
    title: "Apartment & Penthouse Interiors",
    short: "Apartments and penthouses re-planned for light, storage and calm — within tower constraints, beautifully.",
    intro: [
      "Tower living imposes rules — structure, risers, developer guidelines — and rewards precision. Casavera re-plans apartments around daylight and storage, aligns wall systems and joinery to the millimetre, and layers light so compact plans feel generous.",
      "Penthouses add the architectural layer: terraces as outdoor rooms, double-height volumes composed, arrival sequences worthy of the view.",
    ],
    focus: [
      { title: "Re-planning within structure", text: "Opening kitchens, aligning corridors, recovering dead space — everything the tower allows, nothing it forbids." },
      { title: "Storage architecture", text: "Full-height wall systems that absorb clutter and services invisibly." },
      { title: "Penthouse terraces", text: "Outdoor rooms with shade, planting and light composed with the interior." },
      { title: "Developer approvals", text: "Submissions and NOCs handled as routine, not drama." },
    ],
    considerations: [
      "Verify what the tower permits before falling in love with a plan.",
      "Acoustics and servicing matter more in towers — design for neighbours.",
      "Light layers make compact plans feel twice their size.",
    ],
    faqs: [
      { q: "Can you move kitchens and bathrooms in an apartment?", a: "Sometimes — drainage, waterproofing and tower rules decide. We verify feasibility before designing, so you never pay for an unbuildable scheme." },
      { q: "Do you handle developer approvals?", a: "Yes, including NOCs, fit-out permits and completion documentation." },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Interior Architecture", href: "/services/interior-architecture" },
      { label: "Fit-Out", href: "/services/fit-out" },
    ],
    seoTitle: "Apartment & Penthouse Interior Design Dubai | Casavera",
    seoDescription: "Apartment and penthouse interiors in Dubai — re-planning, joinery, light and turnkey fit-out within tower rules. Approved and documented throughout.",
  },
  {
    slug: "offices",
    title: "Office & Workplace Design",
    short: "Workplaces that work — planned around teams, acoustics and daylight, delivered without drama.",
    intro: [
      "Casavera designs offices as working instruments: team adjacencies, meeting rhythms, acoustic separation, daylight for desks and focus rooms that actually focus. Then the in-house team fits them out — joinery, MEP, lighting and furniture — to a programme the business can plan around.",
      "The aesthetic follows the work. Calm, durable, precise — rooms that help people think and clients trust what they see.",
    ],
    focus: [
      { title: "Workplace strategy", text: "Headcounts, growth, meeting culture and hybrid patterns translated into plan." },
      { title: "Acoustics & light", text: "The two factors that decide whether an office works — engineered, not hoped." },
      { title: "Boardrooms & client zones", text: "Arrival and meeting rooms composed to carry the brand quietly." },
      { title: "Turnkey fit-out", text: "Single-programme delivery with documented handover and minimal downtime." },
    ],
    considerations: [
      "Plan for growth and change — churn is cheaper when designed in.",
      "Acoustic testing beats acoustic hoping.",
      "Programme honesty matters more than render beauty.",
    ],
    faqs: [
      { q: "Can you fit out while we keep working?", a: "Often, with phasing. We plan noisy and serviced works around your hours and protect occupied zones properly." },
      { q: "Do you supply office furniture?", a: "We specify and coordinate workplace furniture within the fit-out scope — desks, seating, meeting and breakout pieces." },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Lighting Design", href: "/services/lighting-design" },
    ],
    seoTitle: "Office Interior Design & Fit-Out Dubai | Casavera",
    seoDescription: "Office interiors in Dubai — workplace strategy, design and turnkey fit-out delivered to programme by Casavera. Quiet rooms, honest programmes.",
  },
  {
    slug: "retail",
    title: "Retail & Boutique Design",
    short: "Stores composed to slow footsteps, hold attention and make product the hero.",
    intro: [
      "Retail interiors are choreography: threshold, sightline, pause, fitting, till. Casavera composes boutiques and stores around product hierarchy and light — vitrines, wall systems and fitting rooms detailed to brand standard and built to survive daily trade.",
      "Delivery is phased to protect opening dates, with joinery and lighting commissioned before stock lands.",
    ],
    focus: [
      { title: "Customer journey", text: "Entry, browse, fit, decide — planned in plan and section, not left to chance." },
      { title: "Product light", text: "Accent layers tuned to material — fabric, metal, glass each need their own light." },
      { title: "Bespoke display joinery", text: "Vitrines, wall bays and plinths drawn to the product range." },
      { title: "Opening-date delivery", text: "Programmes worked backwards from launch, with commissioning before stock." },
    ],
    considerations: [
      "Mall rules shape everything — engage them in week one.",
      "Lighting temperature sells more than wall colour.",
      "Detail for daily abuse: corners, kicks, hinges, handles.",
    ],
    faqs: [
      { q: "Do you handle mall approvals?", a: "Yes — mall submissions, permits and handover documentation are part of the scope." },
      { q: "Can you roll out multiple stores?", a: "Where a concept exists, we adapt and deliver it across units with consistent quality control." },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Lighting Design", href: "/services/lighting-design" },
    ],
    seoTitle: "Retail & Boutique Interior Design Dubai | Casavera",
    seoDescription: "Retail interiors in Dubai — boutique design, display joinery, lighting and opening-date fit-out by Casavera. Built for daily trade.",
  },
  {
    slug: "restaurants",
    title: "Restaurant & Café Design",
    short: "Rooms that seat the menu — atmosphere, acoustics, flow and kitchen logic composed together.",
    intro: [
      "A restaurant interior must do three jobs at once: carry the cuisine's story, turn tables comfortably, and survive service. Casavera plans front-of-house around sightlines and acoustics, coordinates kitchen and servery flows honestly, and layers light from lunch brightness to dinner intimacy.",
      "Materials are specified for service reality — stain, scrape, steam and the thousandth chair push.",
    ],
    focus: [
      { title: "Dining atmosphere", text: "Light scenes, acoustics and seating geometry tuned to the concept and the cheque average." },
      { title: "Flow & servery", text: "Pass, stations and back-of-house routes planned with operators, not around them." },
      { title: "Kitchen coordination", text: "Equipment, extraction, drainage and gas integrated with finishes and approvals." },
      { title: "Durable beauty", text: "Surfaces and joinery detailed for nightly service and yearly refresh." },
    ],
    considerations: [
      "Acoustics decide whether guests stay for dessert.",
      "Kitchen extraction and approvals lead the programme — start there.",
      "Design the lunch-to-dinner light transition explicitly.",
    ],
    faqs: [
      { q: "Do you coordinate kitchen equipment and approvals?", a: "Yes — kitchen layout intent, equipment coordination and authority submissions sit inside the scope." },
      { q: "Can you refresh a running restaurant fast?", a: "With phased night works and disciplined procurement, targeted refreshes between seasons are often possible." },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Lighting Design", href: "/services/lighting-design" },
    ],
    seoTitle: "Restaurant & Café Interior Design Dubai | Casavera",
    seoDescription: "Restaurant interiors in Dubai — dining atmosphere, kitchen coordination and durable fit-out by Casavera Interiors. Tuned for service.",
  },
  {
    slug: "hospitality",
    title: "Hospitality Design",
    short: "Hotels and guest experiences composed for arrival, rest and return.",
    intro: [
      "Hospitality design is endurance disguised as ease: lobbies that orient instantly, rooms that sleep quietly, corridors that guide without signage, and every surface specified for occupancy year after year.",
      "Casavera brings an interiors-led hospitality approach — arrival sequences, room prototypes, lighting scenes and joinery systems coordinated through to a snagged, guest-ready handover.",
    ],
    focus: [
      { title: "Arrival & lobby", text: "First sixty seconds choreographed — sightline, light, material, welcome." },
      { title: "Guestroom prototypes", text: "Sleep, work, bathe and store resolved once, then repeated with discipline." },
      { title: "Corridors & transitions", text: "The spaces guests remember subconsciously — lit, quiet, oriented." },
      { title: "Durable specification", text: "Finishes and furniture chosen for housekeeping reality and refresh cycles." },
    ],
    considerations: [
      "Prototype one room completely before multiplying.",
      "Housekeeping flows are design constraints, not afterthoughts.",
      "Light scenes must survive the minibar hour and the 6am checkout.",
    ],
    faqs: [
      { q: "Do you design to operator brand standards?", a: "Yes — we resolve brand standards into coordinated drawings and prototypes with the operator's team." },
      { q: "Can you phase occupied-property works?", a: "With floor-by-floor phasing, protection and guest-experience planning. Honest programmes only." },
    ],
    relatedServices: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Architecture", href: "/services/architecture" },
      { label: "Fit-Out", href: "/services/fit-out" },
      { label: "Bespoke Furniture", href: "/services/bespoke-furniture" },
    ],
    seoTitle: "Hotel & Hospitality Interior Design Dubai | Casavera",
    seoDescription: "Hospitality interiors in Dubai — lobbies, guestrooms and guest-ready delivery by Casavera Interiors. Designed for occupancy, year after year.",
  },
];

export const sectorSlugs = SECTORS.map((s) => s.slug);
