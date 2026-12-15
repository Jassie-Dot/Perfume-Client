export const BRAND = {
  name: 'MAISON NOCTURNE',
  scent: 'LIQUID OBSIDIAN',
  subtitle: 'Crafted in shadow. Suspended in gold.',
  origin: 'PARIS • GRASSE',
  concentration: '32% OIL CONCENTRATION',
  batch: 'SMALL BATCH • GRASSE',
};

export const STORE_TABS = [
  { id: 'collection', label: 'Collection', subtitle: '06 Creations' },
  { id: 'flagship', label: 'Flagship & Engraving', subtitle: 'Bespoke Flacon' },
  { id: 'olfactory', label: 'Olfactory Lab', subtitle: 'Pyramid & Finder' },
  { id: 'atelier', label: 'Atelier & Craft', subtitle: 'Grasse Provenance' },
  { id: 'boutiques', label: 'Salons & Care', subtitle: 'Private Concierge' },
];

export const CATALOG = [
  {
    id: 'liquid-obsidian',
    name: 'Liquid Obsidian',
    subtitle: 'Extrait de Parfum',
    category: 'Oud & Resin',
    concentration: '32% Extrait',
    longevity: '14+ Hours',
    sillage: 'Enveloping',
    badge: 'Flagship Extrait',
    rating: 4.9,
    reviewCount: 142,
    keyNotes: ['Calabrian Bergamot', 'Red Saffron', 'Smoked Labdanum', 'Assam Oud'],
    description:
      'Our nocturnal signature. Molten golden amber resin and charred Spanish labdanum suspended beneath red saffron and smoked velvet silk.',
    image: '/frames/frame_0145.webp',
    gallery: ['/frames/frame_0145.webp', '/frames/frame_0095.webp', '/frames/frame_0040.webp'],
    variants: [
      { size: '50 ML', volumeDetail: '50 ML / 1.7 FL. OZ.', price: 165 },
      { size: '100 ML', volumeDetail: '100 ML / 3.4 FL. OZ.', price: 240 },
      { size: '200 ML', volumeDetail: '200 ML / 6.8 FL. OZ. DECANTER', price: 390 },
    ],
  },
  {
    id: 'ambre-fume',
    name: 'Ambre Fumé',
    subtitle: 'Extrait de Parfum',
    category: 'Oud & Resin',
    concentration: '30% Extrait',
    longevity: '12+ Hours',
    sillage: 'Warm Radiant',
    badge: 'Cellar Reserve',
    rating: 4.8,
    reviewCount: 89,
    keyNotes: ['Roasted Cardamom', 'Siam Benzoin', 'Smoked Amber', 'Myrrh Tears'],
    description:
      'Resinous ambergris warmed over glowing cedar embers, illuminated by green Guatemalan cardamom and sweet Siam benzoin.',
    image: '/images/ambre-fume.jpg',
    gallery: ['/images/ambre-fume.jpg', '/frames/frame_0070.webp', '/frames/frame_0120.webp'],
    variants: [
      { size: '50 ML', volumeDetail: '50 ML / 1.7 FL. OZ.', price: 155 },
      { size: '100 ML', volumeDetail: '100 ML / 3.4 FL. OZ.', price: 225 },
    ],
  },
  {
    id: 'santal-velours',
    name: 'Santal Velours',
    subtitle: 'Extrait de Parfum',
    category: 'Woody & Silk',
    concentration: '28% Extrait',
    longevity: '11+ Hours',
    sillage: 'Intimate Veil',
    badge: 'Bestseller',
    rating: 4.9,
    reviewCount: 114,
    keyNotes: ['White Tea', 'Mysore Sandalwood', 'Cashmere Musk', 'Roasted Tonka'],
    description:
      'Creamy aged sandalwood wrapped in cashmere silk and toasted Venezuelan tonka—serene, tactile, and luminous from dawn into night.',
    image: '/images/santal-velours.jpg',
    gallery: ['/images/santal-velours.jpg', '/frames/frame_0040.webp', '/frames/frame_0095.webp'],
    variants: [
      { size: '50 ML', volumeDetail: '50 ML / 1.7 FL. OZ.', price: 150 },
      { size: '100 ML', volumeDetail: '100 ML / 3.4 FL. OZ.', price: 215 },
    ],
  },
  {
    id: 'iris-nocturne',
    name: 'Iris Nocturne',
    subtitle: 'Extrait de Parfum',
    category: 'Floral & Spice',
    concentration: '28% Extrait',
    longevity: '10+ Hours',
    sillage: 'Refined',
    badge: 'Limited Batch',
    rating: 4.8,
    reviewCount: 67,
    keyNotes: ['Florentine Orris', 'Damask Rose', 'Pink Pepper', 'White Suede'],
    description:
      'Three-year aged Florentine iris butter meets nocturnal Isparta rose and supple suede, lifted by crisp pink peppercorn.',
    image: '/images/iris-nocturne.jpg',
    gallery: ['/images/iris-nocturne.jpg', '/frames/frame_0095.webp', '/frames/frame_0145.webp'],
    variants: [
      { size: '50 ML', volumeDetail: '50 ML / 1.7 FL. OZ.', price: 160 },
      { size: '100 ML', volumeDetail: '100 ML / 3.4 FL. OZ.', price: 230 },
    ],
  },
  {
    id: 'oud-imperial',
    name: 'Oud Impérial',
    subtitle: 'Parfum Absolue',
    category: 'Oud & Resin',
    concentration: '35% Absolue',
    longevity: '16+ Hours',
    sillage: 'Commanding',
    badge: 'Private Vault',
    rating: 5.0,
    reviewCount: 53,
    keyNotes: ['Aged Assam Oud', 'Black Truffle', 'Omani Frankincense', 'Saddle Leather'],
    description:
      'Our highest concentration. Wild-crafted 15-year Assam agarwood grounded in sacred Omani frankincense and dark saddle leather.',
    image: '/images/oud-imperial.jpg',
    gallery: ['/images/oud-imperial.jpg', '/frames/frame_0120.webp', '/frames/frame_0145.webp'],
    variants: [
      { size: '50 ML', volumeDetail: '50 ML / 1.7 FL. OZ.', price: 195 },
      { size: '100 ML', volumeDetail: '100 ML / 3.4 FL. OZ.', price: 285 },
    ],
  },
  {
    id: 'discovery-coffret',
    name: 'Atelier Discovery Coffret',
    subtitle: 'Numbered Trial Set',
    category: 'Discovery Sets',
    concentration: '28–35% Extrait',
    longevity: '12+ Hours',
    sillage: 'Curated Wardrobe',
    badge: 'Redeemable Credit',
    rating: 4.9,
    reviewCount: 218,
    keyNotes: ['Liquid Obsidian', 'Ambre Fumé', 'Santal Velours', 'Iris Nocturne'],
    description:
      'Heavy crystal 5ml atomizers housed in cream-linen packaging. Includes a $55 private credit toward any 100ml flacon.',
    image: '/images/discovery-coffret.jpg',
    gallery: ['/images/discovery-coffret.jpg', '/frames/frame_0010.webp', '/frames/frame_0145.webp'],
    variants: [
      { size: '3 × 5 ML', volumeDetail: '3 × 5 ML TRAVEL EXTRAITS', price: 55 },
      { size: '6 × 5 ML', volumeDetail: 'COMPLETE 6-SCENT WARDROBE', price: 95 },
    ],
  },
];

// Kept for Hero ScrollHeroCanvas compatibility
export const PRODUCTS = [
  {
    id: 'liquid-obsidian-100',
    productId: 'liquid-obsidian',
    name: 'Liquid Obsidian',
    subtitle: 'Extrait de Parfum',
    size: '100 ML',
    volumeDetail: '100 ML / 3.4 FL. OZ. EXTRAIT DE PARFUM',
    price: 240,
    tag: 'Signature Flacon',
    description:
      'Full-weight hand-polished smoked crystal flacon with weighted brushed-brass micro-diffusion atomizer.',
    image: '/frames/frame_0145.webp',
  },
];

export const OLFACTORY_TIERS = [
  {
    tier: '01 / TOP NOTES',
    title: 'Luminous Ignition',
    timing: '0 – 45 MIN',
    description:
      'Sun-drenched Calabrian bergamot cuts through velvet black silk before warm red saffron threads and cracked Tellicherry pepper ignite on skin.',
    notes: [
      { name: 'Calabrian Bergamot', origin: 'Reggio Calabria, Italy', descriptor: 'Cold-pressed crisp citrus rind' },
      { name: 'Red Saffron', origin: 'Khorasan Harvest', descriptor: 'Dry, leathery spice & warmth' },
      { name: 'Black Silk & Pepper', origin: 'Tellicherry, India', descriptor: 'Smoky mineral clarity' },
    ],
  },
  {
    tier: '02 / HEART NOTES',
    title: 'Molten Core',
    timing: '45 MIN – 6 HRS',
    description:
      'Macerated for twelve weeks in dark stone cellars, charred Spanish labdanum melts into nocturnal Damask rose and translucent golden amber resin.',
    notes: [
      { name: 'Smoked Labdanum', origin: 'Andalusia, Spain', descriptor: 'Balsamic, resinous depth' },
      { name: 'Golden Amber Resin', origin: 'Grasse Extraction', descriptor: 'Liquid honeyed warmth' },
      { name: 'Damask Rose', origin: 'Isparta Dawn Pick', descriptor: 'Velvet nocturnal petal' },
    ],
  },
  {
    tier: '03 / BASE NOTES',
    title: 'Eternal Sillage',
    timing: '6 – 14+ HRS',
    description:
      'Aged Assam oud anchors a lingering trail of roasted Madagascar vanilla bean, dark myrrh tears, and skin-hugging mineral musk.',
    notes: [
      { name: 'Aged Assam Oud', origin: 'Wild-Crafted Reserve', descriptor: 'Dry, cathedral-wood resonance' },
      { name: 'Myrrh & Benzoin', origin: 'Somaliland & Siam', descriptor: 'Incense-laced ambergris veil' },
      { name: 'Obsidian Musk', origin: 'House Accord', descriptor: 'Second-skin luminous trail' },
    ],
  },
];

export const ACCORD_INTENSITIES = [
  { label: 'Amber', value: 94, highlight: 'Dominant Resin' },
  { label: 'Smoky', value: 86, highlight: 'Charred Labdanum' },
  { label: 'Woody', value: 82, highlight: 'Aged Assam Oud' },
  { label: 'Spicy', value: 74, highlight: 'Red Saffron' },
  { label: 'Citrus', value: 48, highlight: 'Calabrian Opening' },
];

export const COLLECTOR_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Camille Laurent',
    location: 'Paris, France',
    batch: 'Batch No. 014',
    rating: 5,
    date: 'November 2026',
    title: 'Unmatched depth without harshness',
    body: 'Most oud-amber extraits overpower within ten minutes. Liquid Obsidian opens with dry saffron and settles into warm, glowing skin amber that stays on wool coats for days.',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Julian Vance',
    location: 'London, UK',
    batch: 'Batch No. 012',
    rating: 5,
    date: 'October 2026',
    title: 'The atomizer alone feels sculptural',
    body: 'Ordered the 100ml with custom brass initials. The weighted cap clicks magnetically and the micro-diffusion mist evaporates evenly—easily lasts past 14 hours.',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Elena Rostova',
    location: 'Milan, Italy',
    batch: 'Batch No. 013',
    rating: 5,
    date: 'September 2026',
    title: 'Started with the Discovery Coffret',
    body: 'Redeemed my $55 credit within a week for Liquid Obsidian and Santal Velours. The 2ml sample vial tucked beside the sealed flacon is such a thoughtful luxury standard.',
    verified: true,
  },
];

export const BOUTIQUES = [
  {
    city: 'Paris',
    title: 'Flagship Salon & Engraving Bar',
    address: '14 Rue Saint-Honoré, 75001 Paris',
    hours: 'Mon – Sat • 10:30 – 19:30',
    phone: '+33 1 42 68 55 10',
    services: ['Bespoke Monogram Engraving', 'Refill Fountain', 'Private Olfactory Profiling'],
  },
  {
    city: 'Grasse',
    title: 'Maison Extraction & Cellars',
    address: '8 Chemin des Parfumeurs, 06130 Grasse',
    hours: 'By Private Appointment',
    phone: '+33 4 93 36 18 40',
    services: ['Cellar Maceration Tour', 'Raw Botanical Archive', 'Collector Vault Access'],
  },
  {
    city: 'Milan',
    title: 'Brera Gallery Boutique',
    address: 'Via Solferino 18, 20121 Milano',
    hours: 'Tue – Sun • 11:00 – 19:30',
    phone: '+39 02 657 8821',
    services: ['Scent Wardrobe Consultation', 'Complimentary Gift Coffrets'],
  },
  {
    city: 'Tokyo',
    title: 'Minami-Aoyama Pavilion',
    address: '5-7-21 Minami-Aoyama, Minato-ku',
    hours: 'Daily • 11:00 – 20:00',
    phone: '+81 3 5468 9120',
    services: ['Private Tea & Scent Ritual', 'Engraving Atelier', 'VIP Allocation Pickup'],
  },
];
