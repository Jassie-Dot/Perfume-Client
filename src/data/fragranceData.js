export const BRAND = {
  name: 'MAISON NOCTURNE',
  scent: 'LIQUID OBSIDIAN',
  subtitle: 'Crafted in shadow. Suspended in gold.',
  origin: 'PARIS • GRASSE',
  concentration: '32% OIL CONCENTRATION',
  batch: 'SMALL BATCH • GRASSE',
};

export const PRODUCTS = [
  {
    id: 'liquid-obsidian-100',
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
  {
    id: 'liquid-obsidian-50',
    name: 'Liquid Obsidian',
    subtitle: 'Extrait de Parfum',
    size: '50 ML',
    volumeDetail: '50 ML / 1.7 FL. OZ. EXTRAIT DE PARFUM',
    price: 165,
    tag: 'Collector Edition',
    description:
      'Compact architectural crystal flacon preserving the identical 32% aged extrait formulation.',
    image: '/frames/frame_0070.webp',
  },
  {
    id: 'liquid-obsidian-trio',
    name: 'Discovery Trio',
    subtitle: 'Atelier Study Set',
    size: '3 × 5 ML',
    volumeDetail: '3 × 5 ML / 0.5 FL. OZ. EXTRAIT TRAVEL VIALS',
    price: 55,
    tag: 'Redeemable Credit',
    description:
      'Three hand-filled obsidian glass atomizers exploring Liquid Obsidian alongside Nocturne Reserve & Ambre Fumé.',
    image: '/frames/frame_0040.webp',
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
