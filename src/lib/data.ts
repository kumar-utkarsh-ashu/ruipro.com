export interface Product {
  id: string;
  handle: string;
  title: string;
  shortTitle: string;
  category: 'HDMI Cables' | 'DisplayPort Cables' | 'Modules' | 'Accessories';
  badge?: string;
  price?: string;
  tagline: string;
  description: string;
  highlights: string[];
  lengths?: string[];
  lengthsText?: string;
  installationNotice?: {
    heading?: string;
    content?: string;
  };
  images: string[];
  storeUrl: string;
  amazonUrl?: string;
  specs: {
    bandwidth: string;
    resolution: string;
    connector: string;
    outerDiameter: string;
    coreConstruction: string;
    jacketRating: string;
    audioSupport: string;
    powerConsumption: string;
    conduitPullFriendly: string;
  };
}

export interface NewsItem {
  id: number;
  slug: string;
  date: string;
  title: string;
  category: 'Product Updates' | 'Reviews & Media' | 'Events & Exhibitions' | 'Company News';
  excerpt: string;
  content: string;
  image?: string;
  youtubeId?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  category: string;
  validity: string;
  file: string;
  summary: string;
  previewImage?: string;
  isGroupedATC?: boolean;
  groupVariants?: {
    length: string;
    model: string;
    file: string;
    previewImage?: string;
    summary: string;
  }[];
}

export interface ReviewItem {
  author: string;
  role: string;
  cable: string;
  quote: string;
  source: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  buttonLabel: string;
  buttonUrl: string;
  ctaText?: string;
  ctaLink?: string;
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'P01',
    handle: 'ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable',
    title: 'RUIPRO 8K Detachable Full Fiber Optic Armored HDMI 2.1 Cable',
    shortTitle: 'Detachable Full-Fiber HDMI',
    category: 'HDMI Cables',
    badge: 'Detachable Armored Flagship',
    price: '$149.00',
    tagline: 'Detachable design for easier cable routing.',
    description: 'RUIPRO Gen4AK combines pure optical signal transmission with an ultra-rugged stainless steel armored spiral sheath and detachable connector heads. Designed specifically for long in-wall installations where standard HDMI plugs cannot pass through conduits.',
    highlights: [
      'Compatible with HDMI 2.1 standard (48Gbps data rate)',
      'Detachable connector ends pass through 3/4-inch (20mm) conduits with ease',
      'Stainless steel spiral armor delivers crush, kink, and rodent protection',
      'Supports 8K@60Hz, 4K@120Hz, Dynamic HDR, eARC, VRR, ALLM, QFT',
      'Ultra-low power consumption under 250mW, no external power required'
    ],
    lengths: ['3m (10ft)', '5m (16ft)', '10m (33ft)', '15m (50ft)', '20m (65ft)', '30m (100ft)', '50m (165ft)', '100m (328ft)'],
    lengthsText: '3m · 5m · 10m · 15m · 20m · 30m · 50m · 100m',
    installationNotice: {
      heading: 'Important: Directional Optical Installation',
      content: 'RUIPRO active optical cables are directional. One connector is clearly labeled Source (Tx) for connection to your media player, PC GPU, game console, or AV receiver. The opposite connector is labeled Display (Rx) for connection to your projector, monitor, or television. Please verify direction before pulling through conduits or wall cavities.'
    },
    images: [
      '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_1.jpg',
      '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_2.jpg',
      '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_3.jpg',
      '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable',
    amazonUrl: 'https://www.amazon.com/dp/B0BTGG3GTF?th=1',
    specs: {
      bandwidth: '48Gbps (12Gbps x 4 Channels)',
      resolution: 'Up to 8K@60Hz, 4K@120Hz, 10K@30Hz',
      connector: 'Detachable HDMI Type A with Micro HDMI sub-connector',
      outerDiameter: '4.8mm armored profile (12.5mm pull head diameter)',
      coreConstruction: '4-core pure OM3 optical fiber plus 7-core copper auxiliary',
      jacketRating: 'Flexible TPE with internal stainless steel spiral armor',
      audioSupport: 'Enhanced Audio Return Channel (eARC), Dolby Atmos, DTS:X',
      powerConsumption: 'Under 250mW (powered directly from source HDMI pin 18)',
      conduitPullFriendly: 'Yes, protective pulling capsule included in packaging'
    }
  },
  {
    id: 'P02',
    handle: 'ruipro-8k-armored-full-fiber-optic-hdmi-2-1-cable',
    title: 'RUIPRO 8K Armored Full Fiber Optic HDMI 2.1 Cable',
    shortTitle: 'Armored Full-Fiber HDMI',
    category: 'HDMI Cables',
    badge: 'Heavy-Duty Steel Armor',
    price: '$129.00',
    tagline: 'Full-fiber connectivity with steel armor.',
    description: 'Built for rigorous environments including rental staging, active gaming desks, and crawl spaces. Features an inner continuous spiral steel wrap protecting the internal optical glass fibers from crushing or severe pinching.',
    highlights: [
      'Uncompressed 48Gbps HDMI 2.1 specification support',
      'Stainless steel armored layer resists up to 200kg of compression force',
      'Zero EMI and RFI interference from adjacent power cables',
      'Supports 4K@120Hz gaming, VRR, ALLM, and 12-bit RGB 4:4:4 color',
      'Directional color-coded zinc alloy connector housings'
    ],
    lengths: ['2m (6.6ft)', '3m (10ft)', '5m (16ft)', '7.6m (25ft)', '10m (33ft)', '15m (50ft)', '20m (65ft)', '30m (100ft)'],
    lengthsText: '2m · 3m · 5m · 7.6m · 10m · 15m · 20m · 30m',
    installationNotice: {
      heading: 'Important: Directional Optical Installation',
      content: 'RUIPRO active optical cables are directional. Connect Source (Tx) to the output device and Display (Rx) to the display monitor or projector.'
    },
    images: [
      '/images/products/ruipro-8k-armored-full-fiber-optic-hdmi-2-1-cable/image_1.jpg',
      '/images/products/ruipro-8k-armored-full-fiber-optic-hdmi-2-1-cable/image_2.jpg',
      '/images/products/ruipro-8k-armored-full-fiber-optic-hdmi-2-1-cable/image_3.jpg',
      '/images/products/ruipro-8k-armored-full-fiber-optic-hdmi-2-1-cable/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all/products/ruipro-8k-armored-full-fiber-optic-hdmi-2-1-cable',
    amazonUrl: 'https://www.amazon.com/dp/B0BTGG3GTF?th=1',
    specs: {
      bandwidth: '48Gbps full bandwidth',
      resolution: '8K@60Hz, 4K@120Hz, 4K@144Hz',
      connector: 'Standard HDMI Type A Male to Male (Gold Plated)',
      outerDiameter: '4.8mm',
      coreConstruction: '4 optical fiber cores with stainless steel armored sleeve',
      jacketRating: 'High-flexibility PVC jacket over steel layer',
      audioSupport: 'eARC, ARC, 32 audio channels, Dolby TrueHD',
      powerConsumption: '< 250mW',
      conduitPullFriendly: 'Standard pull (fits 1-inch conduits)'
    }
  },
  {
    id: 'P03',
    handle: '8k-detachable-full-fiber-optic-armored-displayport-cable',
    title: 'RUIPRO 8K Detachable Full Fiber Optic Armored DisplayPort 1.4 Cable',
    shortTitle: 'Detachable DisplayPort 1.4',
    category: 'DisplayPort Cables',
    badge: '32.4Gbps Esports Grade',
    price: '$139.00',
    tagline: 'Detachable DisplayPort for flexible installations.',
    description: 'Designed for high-end PC gaming battle stations, simulation cockpits, and multi-monitor workstations. Transmits full DisplayPort 1.4 HBR3 bandwidth over long distances with zero latency and zero frame drops.',
    highlights: [
      'DisplayPort 1.4 compliant with 32.4Gbps aggregate bandwidth',
      'Supports 8K@60Hz, 4K@144Hz, 4K@240Hz, and 2K@360Hz refresh rates',
      'Detachable connector system allows effortless in-wall routing',
      'Supports DSC 1.2, HDR, HDCP 2.2, and FreeSync / G-Sync compatible',
      'Armored stainless steel core protects against chair wheel rolls and twists'
    ],
    lengths: ['2m (6.6ft)', '3m (10ft)', '5m (16ft)', '10m (33ft)', '15m (50ft)', '20m (65ft)'],
    lengthsText: '2m · 3m · 5m · 10m · 15m · 20m',
    installationNotice: {
      heading: 'Directional Installation Notice',
      content: 'DisplayPort active optical cables are directional. Connect Source to your PC graphics card (GPU) and Display to your monitor.'
    },
    images: [
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_1.jpg',
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_2.jpg',
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_3.jpg',
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all/products/8k-detachable-full-fiber-optic-armored-displayport-cable',
    amazonUrl: 'https://www.amazon.com/dp/B0BTGG3GTF?th=1',
    specs: {
      bandwidth: '32.4Gbps (HBR3 8.1Gbps x 4 Channels)',
      resolution: '8K@60Hz, 4K@144Hz, 4K@240Hz, 1440p@360Hz',
      connector: 'DisplayPort Male to DisplayPort Male (Detachable Heads)',
      outerDiameter: '4.8mm armored profile',
      coreConstruction: '4-core multimode fiber with spiral steel tape armor',
      jacketRating: 'Durable abrasion-resistant TPU jacket',
      audioSupport: '32-channel uncompressed digital audio pass-through',
      powerConsumption: '< 200mW direct from DP pin 20 power delivery',
      conduitPullFriendly: 'Yes, detachable ends pull through 3/4-inch tubes'
    }
  },
  {
    id: 'P04',
    handle: '8k-displayport-to-hdmi-detachable-modules',
    title: 'RUIPRO 8K DisplayPort to HDMI Detachable Modules (Matched Pair)',
    shortTitle: 'DP to HDMI Modules',
    category: 'Modules',
    badge: 'Cross-Protocol Optical Module',
    price: '$69.00',
    tagline: 'Connect a DisplayPort source to an HDMI display.',
    description: 'Precision engineered detachable optical transceiver heads that convert DisplayPort 1.4 GPU signals to HDMI 2.1 display inputs over RUIPRO OM3 MPO trunk cables with zero latency.',
    highlights: [
      'Input: DisplayPort 1.4 Male (Source end)',
      'Output: HDMI 2.1 Male (Display end)',
      'Supports conversion up to 8K@60Hz and 4K@120Hz',
      'Plugs directly into RUIPRO 7-core MPO full-fiber trunk cables',
      'Solid aluminum alloy heat dissipation housing'
    ],
    lengths: ['Modular Transceiver Pair (Source + Display)'],
    lengthsText: 'Modular Matched Pair (Source Tx + Display Rx)',
    images: [
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_1.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_2.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_3.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all/products/8k-displayport-to-hdmi-detachable-modules',
    amazonUrl: 'https://www.amazon.com/dp/B0BTGG3GTF?th=1',
    specs: {
      bandwidth: 'Up to 48Gbps adaptive',
      resolution: '8K@60Hz, 4K@120Hz',
      connector: 'DisplayPort 1.4 Source (Tx) to HDMI 2.1 Display (Rx)',
      outerDiameter: 'Module interface size: 14mm x 18mm',
      coreConstruction: 'Optoelectronic active conversion circuitry',
      jacketRating: 'Precision CNC aluminum alloy housing',
      audioSupport: 'Dolby Atmos, DTS:X, 7.1 surround sound',
      powerConsumption: '< 300mW',
      conduitPullFriendly: 'Connects after cable is pulled'
    }
  },
  {
    id: 'P05',
    handle: 'ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode',
    title: 'RUIPRO MPO Female to Female Full Fiber Optic Armored Cable 7-Core OM3',
    shortTitle: 'MPO 7-Core OM3 Trunk Cable',
    category: 'Accessories',
    badge: 'Pure Optical Backbone',
    price: '$99.00',
    tagline: 'Future-proof optical backbone for enterprise and residential AV.',
    description: 'The definitive optical trunk cable for modern architectural installations. Terminated with ultra-compact MPO connectors that mate directly with RUIPRO detachable HDMI and DisplayPort modules or wall plates.',
    highlights: [
      '7-core OM3 multimode fiber construction (Type A polarity)',
      'Armored steel outer sheath ensures zero degradation in walls or underground',
      'Pull diameter under 12mm fits standard 16mm/20mm electrical conduits',
      'Supports bandwidth beyond 100Gbps for next-generation AV formats',
      'Zero copper conductors inside trunk prevents ground loops and electrical surges'
    ],
    lengths: ['5m (16ft)', '10m (33ft)', '15m (50ft)', '20m (65ft)', '30m (100ft)', '50m (165ft)', '100m (328ft)'],
    lengthsText: '5m · 10m · 15m · 20m · 30m · 50m · 100m',
    images: [
      '/images/products/ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode/image_1.jpg',
      '/images/products/ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode/image_2.jpg',
      '/images/products/ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode/image_3.jpg',
      '/images/products/ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all/products/ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode',
    amazonUrl: 'https://www.amazon.com/dp/B0BTGG3GTF?th=1',
    specs: {
      bandwidth: '100Gbps+ optical capacity',
      resolution: 'Protocol agnostic (determined by transceiver modules)',
      connector: 'MPO Female to MPO Female (7-Core active)',
      outerDiameter: '4.8mm stainless steel armored',
      coreConstruction: 'Corning OM3 50/125um multimode optical fiber',
      jacketRating: 'LSZH (Low Smoke Zero Halogen) / Armored',
      audioSupport: 'Full digital bitstream support',
      powerConsumption: '0mW (passive optical glass)',
      conduitPullFriendly: 'Ultra-easy pull with compact MPO capsule'
    }
  },
  {
    id: 'P06',
    handle: 'keystone-wall-plate-with-mpo-coupler',
    title: 'RUIPRO Keystone Wall Plate with MPO Coupler',
    shortTitle: 'MPO Architectural Wall Plate',
    category: 'Accessories',
    badge: 'Clean Wall Finish',
    price: '$24.99',
    tagline: 'Clean architectural finish for in-wall optical cable terminations.',
    description: 'Provide an elegant, clean finish for in-wall fiber optic runs in luxury home theaters, meeting rooms, and studio patch bays. Features high-grade MPO optical couplers in a standard single-gang keystone wall plate.',
    highlights: [
      'Standard single-gang decorative wall plate form factor',
      'Integrated precision ceramic sleeve MPO fiber coupler',
      'Clean low-profile architectural design in crisp white',
      'Eliminates dangling cables and wall conduit openings',
      'Compatible with RUIPRO detachable fiber systems and patch cables'
    ],
    lengths: ['Standard Single Gang', 'Double Gang Options Available'],
    lengthsText: '1-Port · 2-Port · 4-Port Options',
    images: [
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_1.jpg',
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_2.jpg',
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_3.jpg',
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all/products/keystone-wall-plate-with-mpo-coupler',
    amazonUrl: 'https://www.amazon.com/dp/B0BTGG3GTF?th=1',
    specs: {
      bandwidth: 'Passive optical pass-through (>100Gbps)',
      resolution: 'Native source resolution',
      connector: 'MPO Female Front to MPO Female Back Coupler',
      outerDiameter: 'Fits standard US single gang wall box',
      coreConstruction: 'High-durability ABS faceplate with precision coupler',
      jacketRating: 'Flame retardant UL94V-0',
      audioSupport: 'Full pass-through',
      powerConsumption: '0mW passive',
      conduitPullFriendly: 'Terminates in-wall conduit runs cleanly'
    }
  },
  {
    id: 'P07',
    handle: '8k-hdmi-fiber-cable-cl2-rated',
    title: 'RUIPRO 8K Fiber Optic HDMI Cable CL2 Rated 48Gbps',
    shortTitle: '8K HDMI CL2 In-Wall Cable',
    category: 'HDMI Cables',
    badge: 'Building Code Certified CL2',
    price: '$99.00',
    tagline: 'In-wall fire code safety certified optical HDMI cable.',
    description: 'Engineered specifically to satisfy national electrical and building safety codes for in-wall installations. The CL2-rated jacket formulation provides verified flame resistance and low smoke emission without compromising optical flexibility.',
    highlights: [
      'CL2 rated for safe in-wall residential and commercial installation',
      'Full 48Gbps bandwidth supporting uncompressed 8K@60Hz and 4K@120Hz',
      'Flexible tight bend radius allows smooth 90-degree corner routing',
      'Full support for eARC, Dynamic HDR, Dolby Vision, and HDR10+',
      'Directional zinc alloy plugs with anti-corrosion gold-plated pins'
    ],
    lengths: ['5m (16ft)', '10m (33ft)', '15m (50ft)', '20m (65ft)', '30m (100ft)', '50m (165ft)'],
    lengthsText: '5m · 10m · 15m · 20m · 30m · 50m',
    installationNotice: {
      heading: 'Important: Directional Optical Installation',
      content: 'RUIPRO active optical cables are directional. Connect Source (Tx) to the signal source and Display (Rx) to the television or projector.'
    },
    images: [
      '/images/products/8k-hdmi-fiber-cable-cl2-rated/image_1.jpg',
      '/images/products/8k-hdmi-fiber-cable-cl2-rated/image_2.jpg',
      '/images/products/8k-hdmi-fiber-cable-cl2-rated/image_3.jpg',
      '/images/products/8k-hdmi-fiber-cable-cl2-rated/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all/products/8k-hdmi-fiber-cable-cl2-rated',
    amazonUrl: 'https://www.amazon.com/dp/B0BTGG3GTF?th=1',
    specs: {
      bandwidth: '48Gbps HDMI 2.1 Standard',
      resolution: '8K@60Hz, 4K@120Hz',
      connector: 'HDMI Type A Male to Male',
      outerDiameter: '4.8mm slim profile',
      coreConstruction: '4-core OM3 optical fiber plus 7-core copper auxiliary',
      jacketRating: 'CL2 In-Wall Flame Retardant Rated',
      audioSupport: 'Enhanced Audio Return Channel (eARC), Dolby Atmos',
      powerConsumption: '< 250mW',
      conduitPullFriendly: 'Flexible routing for residential wall cavities'
    }
  },
  {
    id: 'P08',
    handle: '8k-hdmi-fiber-cable',
    title: 'RUIPRO 8K Fiber Optic HDMI Cable 48Gbps Standard Series',
    shortTitle: '8K HDMI Standard Fiber Cable',
    category: 'HDMI Cables',
    badge: 'Ultra-Flexible Best Seller',
    price: '$79.00',
    tagline: 'The world-renowned flexible optical HDMI cable for home theaters.',
    description: 'The standard-bearer that established RUIPRO as an enthusiast favorite on AV forums worldwide. Delivers uncompromising 48Gbps video and audio transmission across runs up to 300 meters with unprecedented cable flexibility.',
    highlights: [
      'Uncompressed 48Gbps optical transmission for 8K video',
      'Ultra-thin 4.8mm outer diameter with extraordinary flexibility',
      'Immune to radio frequency and electromagnetic interference',
      'Tested and acclaimed by enthusiast AV publications and forum users',
      'Zero signal latency for precision gaming and live broadcast'
    ],
    lengths: ['2m (6.6ft)', '3m (10ft)', '5m (16ft)', '10m (33ft)', '15m (50ft)', '20m (65ft)', '30m (100ft)', '50m (165ft)'],
    lengthsText: '2m · 3m · 5m · 10m · 15m · 20m · 30m · 50m',
    installationNotice: {
      heading: 'Important: Directional Optical Installation',
      content: 'RUIPRO active optical cables are directional. Connect Source (Tx) to the signal source and Display (Rx) to the television or projector.'
    },
    images: [
      '/images/products/8k-hdmi-fiber-cable/image_1.jpg',
      '/images/products/8k-hdmi-fiber-cable/image_2.jpg',
      '/images/products/8k-hdmi-fiber-cable/image_3.jpg',
      '/images/products/8k-hdmi-fiber-cable/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all/products/8k-hdmi-fiber-cable',
    amazonUrl: 'https://www.amazon.com/dp/B0BTGG3GTF?th=1',
    specs: {
      bandwidth: '48Gbps HDMI 2.1',
      resolution: '8K@60Hz, 4K@120Hz, 4K@144Hz',
      connector: 'HDMI Type A Male to Male (Gold Plated Contacts)',
      outerDiameter: '4.8mm ultra-slim',
      coreConstruction: '4-core multimode optical fiber with copper auxiliary',
      jacketRating: 'High-grade flexible PVC',
      audioSupport: 'eARC, ARC, 32-channel audio pass-through',
      powerConsumption: '< 250mW',
      conduitPullFriendly: 'Fits standard cable pass-throughs'
    }
  },
  {
    id: 'P09',
    handle: 'ruipro-8k-fiber-hdmi-cable-48gbps-certified',
    title: 'RUIPRO 8K Fiber Optic HDMI 2.1b Cable 48Gbps Certified',
    shortTitle: '8K HDMI ATC Certified Cable',
    category: 'HDMI Cables',
    badge: 'HDMI Forum ATC Certified',
    price: '$119.00',
    tagline: 'Officially certified by HDMI Forum Authorized Test Centers.',
    description: 'Backed by official HDMI Forum ATC test certifications across multiple lengths (7.6m, 10m, and 15m). Guaranteed to comply with every facet of the HDMI 2.1b Ultra High Speed specification, including low EMI emissions.',
    highlights: [
      'Official HDMI Forum Authorized Test Center (ATC) certification',
      'Verified 48Gbps uncompressed transmission up to 15m and beyond',
      'Comprehensive compliance with eARC, VRR, ALLM, and QMS',
      'Engineered by SUNIIN TECHNOLOGY with proprietary optical transceivers',
      'Includes verifiable HDMI Forum holographic verification QR label'
    ],
    lengths: ['7.6m (25ft)', '10m (33ft)', '15m (50ft)', '20m (65ft)', '30m (100ft)'],
    lengthsText: '7.6m · 10m · 15m · 20m · 30m',
    installationNotice: {
      heading: 'Important: Directional Optical Installation',
      content: 'RUIPRO active optical cables are directional. Connect Source (Tx) to the signal source and Display (Rx) to the television or projector.'
    },
    images: [
      '/images/products/ruipro-8k-fiber-hdmi-cable-48gbps-certified/image_1.jpg',
      '/images/products/ruipro-8k-fiber-hdmi-cable-48gbps-certified/image_2.jpg',
      '/images/products/ruipro-8k-fiber-hdmi-cable-48gbps-certified/image_3.jpg',
      '/images/products/ruipro-8k-fiber-hdmi-cable-48gbps-certified/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all/products/ruipro-8k-fiber-hdmi-cable-48gbps-certified',
    amazonUrl: 'https://www.amazon.com/dp/B0BTGG3GTF?th=1',
    specs: {
      bandwidth: '48Gbps HDMI 2.1b Ultra High Speed',
      resolution: '8K@60Hz, 4K@120Hz uncompressed',
      connector: 'Certified HDMI Type A Male to Male with QR verification label',
      outerDiameter: '4.8mm',
      coreConstruction: '4-core high-bandwidth optical glass plus 7 copper wires',
      jacketRating: 'RoHS and CE certified premium compound',
      audioSupport: 'eARC with uncompressed 24-bit 192kHz multi-channel audio',
      powerConsumption: '< 250mW',
      conduitPullFriendly: 'Standard flexible routing'
    }
  },
  {
    id: 'P10',
    handle: 'ruipro-8k-lc-detachable-full-fiber-hdmi-cable',
    title: 'RUIPRO 8K LC Detachable Full-Fiber HDMI Cable',
    shortTitle: '8K LC Detachable Full-Fiber HDMI',
    category: 'HDMI Cables',
    badge: '1-Core Ultra-Slim',
    price: '$139.00',
    tagline: 'Install compact 1-core LC cable first, then fit detachable HDMI modules.',
    description: 'Features a pure optical 1-core LC connector that easily threads through narrow conduits, walls, and tight furniture passages before snapping on precision HDMI 2.1 transceiver heads.',
    highlights: [
      'Compact 1-core LC optical connector with tiny pull profile',
      'Full HDMI 2.1 48Gbps throughput supporting 8K@60Hz and 4K@120Hz',
      'Immune to high EMI and electrical interference up to 200m',
      'Replace or service HDMI heads without replacing installed fiber run',
      'Includes protective pull cap and lanyard'
    ],
    lengths: ['10m (33ft)', '15m (50ft)', '20m (65ft)', '30m (100ft)', '50m (165ft)', '70m (230ft)', '100m (328ft)'],
    lengthsText: '10m · 15m · 20m · 30m · 50m · 70m · 100m',
    installationNotice: {
      heading: 'Important: Directional Optical Installation',
      content: 'Install the compact 1-core LC cable first through conduits, then fit and secure the Source (Tx) and Display (Rx) HDMI modules.'
    },
    images: [
      '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_1.jpg',
      '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_2.jpg',
      '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_3.jpg',
      '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all',
    specs: {
      bandwidth: '48Gbps full bandwidth',
      resolution: '8K@60Hz, 4K@120Hz, 10K@30Hz',
      connector: 'LC Detachable to HDMI 2.1 Active Optical Heads',
      outerDiameter: '3.0mm ultra-slim optical core',
      coreConstruction: 'Single-strand pure silica multimode fiber core',
      jacketRating: 'Plenum/Riser flame-resistant compound',
      audioSupport: 'eARC, Dolby Atmos, DTS:X master audio',
      powerConsumption: '< 250mW',
      conduitPullFriendly: 'Ultra-slim 8mm pull profile'
    }
  },
  {
    id: 'P11',
    handle: 'ruipro-8k-displayport-1-4-active-optical-cable',
    title: 'RUIPRO 8K DisplayPort 1.4 Active Optical Cable (Standard Series)',
    shortTitle: '8K DisplayPort 1.4 AOC',
    category: 'DisplayPort Cables',
    badge: 'Direct High-Speed Connection',
    price: '$119.00',
    tagline: 'Long-distance DisplayPort connectivity for professional AV.',
    description: 'A direct-connect active optical DisplayPort cable engineered for high refresh rate gaming monitors, multi-display command centers, and broadcast graphics workstations up to 100 meters.',
    highlights: [
      'DisplayPort 1.4 HBR3 specification supporting 32.4Gbps bandwidth',
      'Supports uncompressed 8K@60Hz and 4K@144Hz with HDR',
      'Fixed zinc alloy connector heads with locking latches',
      'Full support for Display Stream Compression (DSC 1.2a)',
      'Highly flexible outer jacket engineered for tight desk and rack bends'
    ],
    lengths: ['2m (6.6ft)', '3m (10ft)', '5m (16ft)', '10m (33ft)', '15m (50ft)', '20m (65ft)', '30m (100ft)'],
    lengthsText: '2m · 3m · 5m · 10m · 15m · 20m · 30m',
    installationNotice: {
      heading: 'Directional Installation Notice',
      content: 'DisplayPort active optical cables are directional. Ensure Source end is connected to the PC GPU and Display end to the monitor.'
    },
    images: [
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_1.jpg',
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_2.jpg',
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_3.jpg',
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all',
    specs: {
      bandwidth: '32.4Gbps (8.1Gbps per channel)',
      resolution: '8K@60Hz, 4K@144Hz, 2K@240Hz',
      connector: 'DisplayPort Male to Male with latching mechanism',
      outerDiameter: '4.8mm slim flexible cable',
      coreConstruction: '4 optical fibers with 7 copper control conductors',
      jacketRating: 'Flexible PVC jacket',
      audioSupport: '32 digital audio channels, 1536kHz audio sample rate',
      powerConsumption: '< 200mW',
      conduitPullFriendly: 'Standard pull format'
    }
  },
  {
    id: 'P12',
    handle: 'ruipro-full-featured-usb4-type-c-optical-cable',
    title: 'RUIPRO Full-Featured USB4 Active Optical Cable (8K & 60W PD)',
    shortTitle: 'Full-Featured USB4 Type-C AOC',
    category: 'DisplayPort Cables',
    badge: 'Video + Data + Power',
    price: '$129.00',
    tagline: 'One long optical cable for video, high-speed data, and power delivery.',
    description: 'Integrates DisplayPort Alt Mode video up to 8K@60Hz / 4K@144Hz, 10Gbps data throughput, and 60W USB Power Delivery into an ultra-flexible optical cable designed for studio monitors and USB-C docks.',
    highlights: [
      'DisplayPort Alt Mode video transmission up to 8K@60Hz / 4K@144Hz',
      'High-speed USB data transfer up to 10Gbps',
      'Integrated copper conductors deliver up to 60W USB Power Delivery (PD)',
      'Ideal for USB-C laptops, creative workstations, and conference cameras',
      'Robust alloy housings with strain relief protection'
    ],
    lengths: ['3m (10ft)', '5m (16ft)', '10m (33ft)', '15m (50ft)'],
    lengthsText: '3m · 5m · 10m · 15m',
    installationNotice: {
      heading: 'Compatibility Notice',
      content: 'Designed for USB-C devices supporting DisplayPort Alt Mode. Connect Source to host computer and Display to monitor or docking station.'
    },
    images: [
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_1.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_2.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_3.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all',
    specs: {
      bandwidth: '10Gbps data + DP Alt Mode (32.4Gbps equivalent)',
      resolution: '8K@60Hz, 4K@144Hz, 5K@60Hz',
      connector: 'USB Type-C Male to Male',
      outerDiameter: '5.0mm hybrid optical construction',
      coreConstruction: 'Multimode optical fiber + isolated power cores',
      jacketRating: 'High-flexibility TPE jacket',
      audioSupport: 'Multi-channel digital audio over DisplayPort Alt Mode',
      powerConsumption: 'Up to 60W Power Delivery pass-through',
      conduitPullFriendly: 'Slim compact Type-C form factor'
    }
  },
  {
    id: 'P13',
    handle: 'ruipro-8k-hdmi-to-hdmi-detachable-replacement-modules',
    title: 'RUIPRO 8K HDMI to HDMI Detachable Modules (Matched Pair)',
    shortTitle: '8K HDMI to HDMI Detachable Modules',
    category: 'Modules',
    badge: 'HDMI 2.1 Transceivers',
    price: '$65.00',
    tagline: 'Matched HDMI 2.1 transceiver heads for MPO optical trunks.',
    description: 'Precision optoelectronic module pair designed to mate seamlessly with RUIPRO 7-core MPO full-fiber cables, converting optical laser streams to HDMI 2.1 48Gbps electrical signals.',
    highlights: [
      'Matched Source (Tx) and Display (Rx) module set',
      'Supports 48Gbps uncompressed HDMI 2.1 video up to 8K@60Hz and 4K@120Hz',
      'Plugs effortlessly into RUIPRO 7-core Type A OM3 MPO cable trunks',
      'Compact zinc-aluminum alloy shell protects transceivers',
      'Allows easy upgrades to future video standards without replacing trunk'
    ],
    lengths: ['Matched Transceiver Pair (Tx + Rx)'],
    lengthsText: 'Modular Matched Pair (Source Tx + Display Rx)',
    images: [
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_2.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_1.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_3.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all',
    specs: {
      bandwidth: '48Gbps HDMI 2.1 aggregate',
      resolution: '8K@60Hz, 4K@120Hz, Dynamic HDR',
      connector: 'HDMI Type A Male with MPO female optical socket',
      outerDiameter: '14mm x 18mm module cross section',
      coreConstruction: 'Active laser diode transmitter & photodiode receiver',
      jacketRating: 'Cast metal electromagnetic shielding',
      audioSupport: 'eARC, Dolby Atmos, DTS:X',
      powerConsumption: '< 250mW direct from HDMI pin 18',
      conduitPullFriendly: 'Snapped into place after in-wall cable pull'
    }
  },
  {
    id: 'P14',
    handle: 'ruipro-8k-displayport-to-displayport-detachable-modules',
    title: 'RUIPRO 8K DisplayPort to DisplayPort Detachable Modules (Matched Pair)',
    shortTitle: '8K DP to DP Detachable Modules',
    category: 'Modules',
    badge: 'DP 1.4 Transceivers',
    price: '$65.00',
    tagline: 'High-speed DisplayPort transceiver heads for modular optical setups.',
    description: 'Designed for MPO-based modular installations, transmitting 32.4Gbps DisplayPort 1.4 signals over long fiber optic runs with zero latency for esports arenas and simulation rigs.',
    highlights: [
      'Matched pair: DisplayPort Source (Tx) and DisplayPort Display (Rx)',
      'Supports 8K@60Hz, 4K@144Hz, 2K@240Hz, and G-Sync/FreeSync',
      'Direct coupling to RUIPRO 7-core OM3 MPO trunk cables',
      'Die-cast metal housings optimize heat dissipation and durability',
      'Protective locking latch ensures secure port engagement'
    ],
    lengths: ['Matched Transceiver Pair (Tx + Rx)'],
    lengthsText: 'Modular Matched Pair (Source Tx + Display Rx)',
    images: [
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_2.jpg',
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_1.jpg',
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_3.jpg',
      '/images/products/8k-detachable-full-fiber-optic-armored-displayport-cable/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all',
    specs: {
      bandwidth: '32.4Gbps DP 1.4 HBR3',
      resolution: '8K@60Hz, 4K@144Hz, 1440p@240Hz',
      connector: 'DisplayPort Male with MPO female receiver',
      outerDiameter: '14mm x 18mm module profile',
      coreConstruction: 'High-efficiency optoelectronic converter',
      jacketRating: 'Aluminum alloy shielding enclosure',
      audioSupport: '32-channel digital audio pass-through',
      powerConsumption: '< 200mW',
      conduitPullFriendly: 'Connects after trunk cable installation'
    }
  },
  {
    id: 'P15',
    handle: 'ruipro-usb-c-to-hdmi-detachable-optical-modules',
    title: 'RUIPRO USB-C to HDMI Detachable Optical Transceiver Modules',
    shortTitle: 'USB-C to HDMI Detachable Modules',
    category: 'Modules',
    badge: 'USB-C Cross-Protocol',
    price: '$69.00',
    tagline: 'Connect USB-C laptops and devices to remote HDMI screens.',
    description: 'Converts USB Type-C DisplayPort Alt Mode video signals into optical pulses for transmission across RUIPRO MPO fiber trunks, terminating at an HDMI 2.1 display head.',
    highlights: [
      'Source: USB Type-C connector (DisplayPort Alt Mode input)',
      'Display: HDMI 2.1 Male connector (Up to 8K@60Hz / 4K@120Hz output)',
      'Mates with standard RUIPRO 7-core MPO multimode fiber runs',
      'Eliminates external converter boxes and wall adapters',
      'Ideal for executive conference tables and presentation podiums'
    ],
    lengths: ['Matched Transceiver Pair (USB-C Tx + HDMI Rx)'],
    lengthsText: 'Modular Matched Pair (USB-C Source + HDMI Display)',
    images: [
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_3.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_1.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_2.jpg',
      '/images/products/8k-displayport-to-hdmi-detachable-modules/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all',
    specs: {
      bandwidth: 'Up to 48Gbps adaptive conversion',
      resolution: '8K@60Hz, 4K@120Hz, 4K@144Hz',
      connector: 'USB-C Male (Source) to HDMI Male (Display)',
      outerDiameter: 'Compact transceiver body',
      coreConstruction: 'Integrated protocol conversion chip + optical lasers',
      jacketRating: 'Anodized aluminum alloy housing',
      audioSupport: 'Multi-channel digital audio pass-through',
      powerConsumption: '< 300mW',
      conduitPullFriendly: 'Snapped onto pulled MPO cable'
    }
  },
  {
    id: 'P16',
    handle: 'ruipro-rj45-to-rj45-gigabit-ethernet-optical-modules',
    title: 'RUIPRO RJ45 to RJ45 Gigabit Ethernet Optical Transceiver Modules',
    shortTitle: 'RJ45 to RJ45 Optical Modules',
    category: 'Modules',
    badge: 'Optical Network Extension',
    price: '$59.00',
    tagline: 'Transmit Gigabit Ethernet over armored optical fiber with zero surge risk.',
    description: 'Enables high-speed 1000Base-T Gigabit Ethernet over RUIPRO OM3 MPO optical trunks. Perfect for interconnecting network switches between separate buildings or server rooms with complete electrical isolation.',
    highlights: [
      '1000Base-T Gigabit Ethernet support (backward compatible 10/100 Mbps)',
      'Total galvanic and electrical isolation prevents lightning and surge damage',
      'Plugs into standard RUIPRO 7-core MPO trunk infrastructure',
      'Zero electromagnetic interference in high-voltage industrial setups',
      'Simple plug-and-play operation with no driver configuration needed'
    ],
    lengths: ['Matched Module Pair (Tx & Rx)'],
    lengthsText: 'Matched Network Module Pair (RJ45 Tx & Rx)',
    images: [
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_2.jpg',
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_1.jpg',
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_3.jpg',
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all',
    specs: {
      bandwidth: '1000Mbps Gigabit Ethernet',
      resolution: 'Network data pass-through',
      connector: 'Standard RJ45 8P8C Socket to MPO Optical Interface',
      outerDiameter: 'Standard modular transceiver footprint',
      coreConstruction: 'Media conversion optical chipset',
      jacketRating: 'Electrostatic discharge protected casing',
      audioSupport: 'Dante, AES67, and IP audio compatible',
      powerConsumption: '< 350mW',
      conduitPullFriendly: 'Connects at endpoint terminations'
    }
  },
  {
    id: 'P17',
    handle: 'ruipro-mpo-male-to-female-armored-extension-cable',
    title: 'RUIPRO 7-Core Type A OM3 MPO Male-to-Female Armored Extension Cable',
    shortTitle: '7-Core MPO Armored Extension Cable',
    category: 'Accessories',
    badge: 'Trunk Extension',
    price: '$89.00',
    tagline: 'Extend existing MPO runs without replacing installed fiber lines.',
    description: 'Armored stainless steel 7-core OM3 optical extension cable fitted with one MPO male pin connector and one MPO female socket. Extends any RUIPRO modular run with zero signal degradation.',
    highlights: [
      'MPO Male (with alignment guide pins) to MPO Female configuration',
      'Continuous stainless steel spiral armor sheath resists crush forces up to 200kg',
      'High-bandwidth Corning OM3 50/125um multimode glass fiber cores',
      'Compatible with all RUIPRO detachable HDMI, DP, and USB-C modules',
      'Precision PC polished end-faces for low insertion loss (<0.35dB)'
    ],
    lengths: ['5m (16ft)', '10m (33ft)', '15m (50ft)', '20m (65ft)', '30m (100ft)'],
    lengthsText: '5m · 10m · 15m · 20m · 30m',
    images: [
      '/images/products/ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode/image_2.jpg',
      '/images/products/ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode/image_1.jpg',
      '/images/products/ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode/image_3.jpg',
      '/images/products/ruipro-mpo-female-to-female-fiber-optic-cable-7-core-type-a-om3-multimode/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all',
    specs: {
      bandwidth: '> 100Gbps optical bandwidth',
      resolution: 'Transparent pass-through',
      connector: 'MPO Male (with pins) to MPO Female (pinless)',
      outerDiameter: '4.8mm armored profile',
      coreConstruction: '7 active OM3 multimode fiber strands',
      jacketRating: 'LSZH with inner flexible stainless steel wrap',
      audioSupport: 'Transparent digital audio bitstream',
      powerConsumption: '0mW passive',
      conduitPullFriendly: 'Compact MPO profile fits standard tubes'
    }
  },
  {
    id: 'P18',
    handle: 'ruipro-3-to-1-mpo-breakout-adapter',
    title: 'RUIPRO 3-to-1 MPO Multi-Channel Breakout Adapter (24-Core)',
    shortTitle: '3-to-1 MPO Breakout Adapter',
    category: 'Accessories',
    badge: 'Multi-Channel Integration',
    price: '$79.00',
    tagline: 'Carries three independent AV links over one shared 24-core MPO trunk.',
    description: 'Multiplexes three independent 7-core optical channels into a single 24-core MPO high-density trunk. Used as a matched pair at both endpoints to route three separate 8K video feeds through a single conduit run.',
    highlights: [
      'Consolidates three 7-core MPO channels into one 24-core backbone trunk',
      'Reduces required wall conduits and simplifies complex architectural pulls',
      'Maintains complete channel isolation with zero crosstalk',
      'Engineered with precision internal optical waveguides and low-loss couplers',
      'Rugged metal chassis designed for equipment rack or wall box mounting'
    ],
    lengths: ['Single Adapter Unit / Matched Pair'],
    lengthsText: 'Single Adapter Unit · Matched Endpoint Pair',
    images: [
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_3.jpg',
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_1.jpg',
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_2.jpg',
      '/images/products/keystone-wall-plate-with-mpo-coupler/image_4.jpg'
    ],
    storeUrl: 'https://ruipro.store/collections/all',
    specs: {
      bandwidth: 'Carries 3x 48Gbps (144Gbps total aggregate)',
      resolution: 'Supports up to three independent 8K@60Hz video channels',
      connector: '3x 7-core MPO female ports to 1x 24-core MPO trunk port',
      outerDiameter: 'Compact breakout adapter enclosure',
      coreConstruction: 'Corning high-bandwidth optical internal distribution',
      jacketRating: 'Impact-resistant aluminum housing',
      audioSupport: 'Transparent pass-through for all three channels',
      powerConsumption: '0mW passive optical',
      conduitPullFriendly: 'Mounts at wall plate or AV rack endpoint'
    }
  }
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/images/banners/hero-01-dp-gaming.jpg',
    title: 'DETACHABLE FIBER DP 1.4',
    subtitle: '8K@60Hz · 4K@144Hz · 32.4Gbps · HDR Esports Grade',
    description: 'Conduit-friendly optical architecture transmitting 32.4Gbps for esports, sim racing, and dual-monitor workstations.',
    buttonLabel: 'Shop Official Store',
    buttonUrl: 'https://ruipro.store/collections/all/products/8k-detachable-full-fiber-optic-armored-displayport-cable',
    ctaText: 'Explore DisplayPort Cables',
    ctaLink: '/products?category=DisplayPort+Cables'
  },
  {
    id: 'slide-2',
    image: '/images/banners/hero-02-hdmi-detachable.jpg',
    title: 'GEN4AK DETACHABLE 8K HDMI',
    subtitle: '48Gbps Uncompressed HDMI 2.1 with Stainless Steel Spiral Armor',
    description: 'Slim detachable heads pull through tight 3/4-inch conduits effortlessly while stainless steel spiral armor protects your run.',
    buttonLabel: 'Shop Official Store',
    buttonUrl: 'https://ruipro.store/collections/all/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable',
    ctaText: 'Explore Detachable HDMI',
    ctaLink: '/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable'
  },
  {
    id: 'slide-3',
    image: '/images/banners/hero-03-commercial.jpg',
    title: 'COMMERCIAL AV & INTEGRATION',
    subtitle: 'Zero Signal Degradation Over 300 Meters',
    description: 'Deliver crisp 4K/8K corporate presentations, video walls, and medical imaging with total immunity to electromagnetic noise.',
    buttonLabel: 'Shop Official Store',
    buttonUrl: 'https://ruipro.store/collections/all',
    ctaText: 'Commercial Solutions',
    ctaLink: '/about'
  },
  {
    id: 'slide-4',
    image: '/images/banners/hero-04-hdmi-gaming.jpg',
    title: '8K ULTRA HIGH SPEED HDMI 2.1',
    subtitle: 'Passed HDMI Forum ATC Laboratory Testing up to 15 Meters',
    description: 'Instant response times with zero lag, VRR, ALLM, and full 12-bit RGB 4:4:4 color depth for PS5, Xbox Series X, and RTX 40-Series.',
    buttonLabel: 'Shop Official Store',
    buttonUrl: 'https://ruipro.store/collections/all/products/ruipro-8k-fiber-hdmi-cable-48gbps-certified',
    ctaText: 'Shop Gaming Range',
    ctaLink: '/products'
  },
  {
    id: 'slide-5',
    image: '/images/banners/hero-05-home-theater.jpg',
    title: 'PURE OPTICAL HOME THEATER',
    subtitle: 'Zero Signal Attenuation and Zero EMI/RFI Noise up to 300 Meters',
    description: 'Experience laser projectors and OLED screens exactly as directors intended, even when equipment racks are 50 to 100 feet away.',
    buttonLabel: 'Shop Official Store',
    buttonUrl: 'https://ruipro.store/collections/all',
    ctaText: 'Home Theater Range',
    ctaLink: '/products'
  },
  {
    id: 'slide-6',
    image: '/images/banners/hero-06-dp-refresh.jpg',
    title: 'HIGH REFRESH RATE GAMING AOC',
    subtitle: 'Ruggedized Optical Performance',
    description: 'Crush-proof stainless steel armor built for high-demand tournament and production environments.',
    buttonLabel: 'Shop Official Store',
    buttonUrl: 'https://ruipro.store/collections/all/products/8k-detachable-full-fiber-optic-armored-displayport-cable',
    ctaText: 'View Catalog',
    ctaLink: '/products'
  }
];

export const TRUST_METRICS = [
  { value: '11+', label: 'Years Of Establishment' },
  { value: '37+', label: 'Total Dedicated Employees' },
  { value: '39+', label: 'International Distributors' },
  { value: '315,000+', label: 'Cumulative Global Users' }
];

export const REVIEWS: ReviewItem[] = [
  {
    author: 'Wiley Hodges',
    role: 'Home Theater Enthusiast',
    cable: '15m RUIPRO Fiber HDMI Cable',
    source: 'Verified Customer Review',
    quote: 'Here’s the solution to my deluxe problem. I have a lovely LG 55″ OLED tv, and my A/V equipment is about 30 feet away in a closet, due to my wife having successfully waged a campaign against wires a few years ago. I wanted to view 4K and Dolby Vision from my spiffy new Apple TV 4K. Alas, my existing HDMI extender solution wasn’t even good for 4K/60, and forget the higher bit rates. This cable delivers. It’s flexible enough that it was relatively easy to route it through walls, holes in floors, etc. It delivers the 18.2Gbps data rate you need for 4K Dolby Vision and 4K HDR10 4:2:2 content with zero flicker.'
  },
  {
    author: 'Rob Lewis',
    role: 'Audiophile & AV Reviewer',
    cable: '10m RUIPRO Fiber Cable',
    source: 'AV Forum Benchmark',
    quote: 'I have the 10m Ruipro cable and ran it around the room to give it a good run. Changed all of the Oppo player settings so that it would run at max bandwidth, and the Ruipro passed with flying colours. The final test for the first night was Billy Lynn’s Long Halftime Walk 4K UHD which runs at 60FPS, and again the Ruipro had absolutely no issues. Best solution on the market.'
  },
  {
    author: 'Alyssa',
    role: 'Verified Buyer',
    cable: '50ft RUIPRO Optical HDMI Cable',
    source: 'Verified Customer Review',
    quote: 'Took a chance and ordered 50 ft HDMI with ethernet. Always had problems with devices connecting at UHD. Although they were marked as "certified for long distances" I had nothing but problems. Looking for solutions I found Fiber cables. Bought 4 and ran them across the room. What a difference! Everything works and not a screen flicker. You get what you pay for.'
  },
  {
    author: 'Simon',
    role: 'Home Theater Builder',
    cable: '8K GEN3 HDMI Fiber Optic Cable',
    source: 'Verified Customer Review',
    quote: 'I tested a bunch of cables, and this is the only cable above 15ft that supported 8K with the Denon 3700H receiver HDMI cable test. It was the only long cable that supported 8K flawlessly. If you connect this to AppleTV 4K make sure you use the USB power dongle that comes with the package, otherwise Apple TV cannot show Dolby Vision or HDR content.'
  },
  {
    author: 'K. Dougherty',
    role: 'Dedicated Theater Owner',
    cable: '10m RUIPRO Fiber HDMI Cables',
    source: 'AV Enthusiast Review',
    quote: 'I have a 30′ run in my home theater going through a conduit from screen to projector. Normal HDMI was failing to carry the native 4K signal. Now that I have taken delivery on two of the 10M cables I can confirm that they work flawlessly. Tested multiple sources (UHD BluRays, 4K MKV files, etc.) and have yet to have a failed experience. I can definitely recommend this product to anyone.'
  },
  {
    author: 'Mark Aligbe',
    role: 'PC Gamer & Esports Enthusiast',
    cable: 'RUIPRO Active Optical DisplayPort Cable',
    source: 'Hardware Enthusiast Review',
    quote: 'I’m running this to a Samsung CHG70, and there’s no discernable lag and the image is crisp and fluid. HDR 144Hz @2560×1440 works correctly, driven by either a 1080 Ti or Radeon VII. I also ran this with a Samsung CRG50 with zero issues @144Hz, 1920×1080. If you need a long run without latency, this cable will do the job.'
  }
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-atc-series',
    title: 'HDMI Forum ATC Testing Confirmation (SNAOC21V101A Series)',
    category: 'HDMI 2.1 ATC Certification',
    validity: 'Model Series SNAOC21V101A (7.6m, 10m & 15m)',
    file: '/docs/certificates/HDMI-Forum-ATC-SNAOC21V101A-15m.pdf.pdf',
    summary: 'Official Authorized Test Center (ATC) laboratory test reports confirming uncompressed 48Gbps ultra high speed compliance across 7.6m, 10m, and 15m cable lengths.',
    previewImage: '/images/certificates/HDMI-Forum-ATC-SNAOC21V101A-15m.jpg',
    isGroupedATC: true,
    groupVariants: [
      {
        length: '7.6m (25ft)',
        model: 'Model SNAOC21V101A (7.6 Meters)',
        file: '/docs/certificates/HDMI-Forum-ATC-SNAOC21V101A-7.6m.pdf.pdf',
        previewImage: '/images/certificates/HDMI-Forum-ATC-SNAOC21V101A-7.6m.jpg',
        summary: 'Official ATC test confirmation for 7.6m (25ft) cable meeting full Ultra High Speed HDMI 2.1 specifications.'
      },
      {
        length: '10m (33ft)',
        model: 'Model SNAOC21V101A (10 Meters)',
        file: '/docs/certificates/HDMI-Forum-ATC-SNAOC21V101A-10m.pdf.pdf',
        previewImage: '/images/certificates/HDMI-Forum-ATC-SNAOC21V101A-10m.jpg',
        summary: 'ATC test confirmation certifying full bandwidth, low EMI interference, and eARC support on 10m cable runs.'
      },
      {
        length: '15m (50ft)',
        model: 'Model SNAOC21V101A (15 Meters)',
        file: '/docs/certificates/HDMI-Forum-ATC-SNAOC21V101A-15m.pdf.pdf',
        previewImage: '/images/certificates/HDMI-Forum-ATC-SNAOC21V101A-15m.jpg',
        summary: 'Official Authorized Test Center (ATC) laboratory test report confirming uncompressed 48Gbps compliance at 15 meters length.'
      }
    ]
  },
  {
    id: 'cert-adopter',
    title: 'SUNIIN Official HDMI Adopter Agreement',
    category: 'HDMI Licensing',
    validity: 'Valid through July 30, 2027',
    file: '/docs/certificates/SUNIIN-HDMI-Adopter-2026-2027.pdf.pdf',
    previewImage: '/images/certificates/SUNIIN-HDMI-Adopter-2026-2027.jpg',
    summary: 'Official HDMI licensing agreement issued under parent corporation SUNIIN TECHNOLOGY CO., LIMITED.'
  },
  {
    id: 'cert-ce',
    title: 'CE-EMC Compliance Certificate',
    category: 'European Electromagnetic Compatibility',
    validity: 'SNAOC21V101A Series',
    file: '/docs/certificates/CE-EMC-SNAOC21V101A-Series.pdf.pdf',
    previewImage: '/images/certificates/CE-EMC-SNAOC21V101A-Series_Page-1.jpg',
    summary: 'Confirms that optical transceivers operate within stringent European electromagnetic radiation thresholds.'
  },
  {
    id: 'cert-rohs',
    title: 'RoHS Environmental Safety Certificate',
    category: 'Hazardous Substances Compliance',
    validity: 'SNAOC21V101A Series',
    file: '/docs/certificates/RoHS-SNAOC21V101A-Series.pdf.pdf',
    previewImage: '/images/certificates/RoHS-SNAOC21V101A-Series.jpg',
    summary: 'Guarantees lead-free, non-toxic manufacturing in full compliance with European RoHS directives.'
  },
  {
    id: 'cert-pops',
    title: 'POPs-SCCP Chemical Test Report',
    category: 'Chemical Safety Reference',
    validity: 'SNAOC21V101A Series',
    file: '/docs/certificates/POPs-SCCP-Test-Report-SNAOC21V101A-Series.pdf.pdf',
    previewImage: '/images/certificates/POPs-SCCP-Test-Report-SNAOC21V101A-Series_Page-1.jpg',
    summary: 'Supplementary laboratory chemical safety certification verifying absence of short-chain chlorinated paraffins.'
  }
];

export const NEWS_ARTICLES: NewsItem[] = [
  {
    id: 1,
    slug: 'ezyhd-highest-sales-distributor-award-2022',
    date: 'January 10th, 2026',
    title: 'EZYHD Wins Ruipro Highest Sales Distributor Award for 2022',
    category: 'Company News',
    excerpt: 'For the fourth consecutive year, EZYHD has led all international distributors in sales and customer service across Australia and New Zealand.',
    content: 'EZYHD won the Ruipro Highest Sales of all Distributors Award and broke all sales records again in 2022 with strong marketing and customer service throughout Oceania. This marks the fourth year running that EZYHD has led the field in worldwide sales after winning in 2019, 2020, and 2021. RUIPRO extends its sincere appreciation to the entire EZYHD team for their dedication to customer excellence and optical innovation.',
    image: '/images/news/01.jpg'
  },
  {
    id: 2,
    slug: 'ruipro-hdmi-2-1-aoc-passed-atc-testing-10m-7-6m',
    date: 'August 14th, 2022',
    title: 'RUIPRO HDMI 2.1 AOC Cable 10m & 7.6m Passed HDMI Forum ATC Testing',
    category: 'Product Updates',
    excerpt: 'Following rigorous laboratory testing, RUIPRO 10m and 7.6m active optical cables have officially received HDMI Forum ATC certification.',
    content: 'Following extensive engineering optimization, RUIPRO HDMI 2.1 AOC cables in 10m and 7.6m lengths have officially passed the HDMI Forum Authorized Test Center (ATC) testing. This milestone reinforces RUIPRO as an industry leader in certified Ultra High Speed connectivity, delivering uncompressed 48Gbps signal integrity across long distances.',
    image: '/images/news/02.jpg'
  },
  {
    id: 3,
    slug: 'ruipro-8k-gen4ak-hdmi-2-1-cable-released',
    date: 'February 25th, 2022',
    title: 'RUIPRO 8K GEN4/AK Full Fiber Armored HDMI Cable Released',
    category: 'Product Updates',
    excerpt: 'Announcing our latest flagship Gen4AK detachable armored cable featuring pure optical architecture and 48Gbps throughput.',
    content: 'RUIPRO has officially released the RUIPRO 8K GEN4/AK full fiber armored HDMI cable. This flagship product combines a detachable connector system that fits narrow conduits with stainless steel armor for unmatched physical protection. It meets all requirements of HDMI 2.1, including uncompressed 8K@60Hz, 4K@120Hz, eARC, and transmission distances up to 300 meters.',
    image: '/images/news/03.jpg'
  },
  {
    id: 4,
    slug: 'ezyhd-highest-sales-award-2021',
    date: 'January 5th, 2022',
    title: 'EZYHD Wins the Ruipro Highest Sales of all Distributors Award in 2021',
    category: 'Company News',
    excerpt: 'EZYHD breaks records again with outstanding technical support and customer satisfaction across Oceania.',
    content: 'EZYHD has won the Ruipro Highest Sales of all Distributors Award for 2021. This is the third year running that EZYHD has led the field in worldwide sales. Their unmatched technical support and proactive advice have made RUIPRO the brand of choice for home theaters throughout Australia and New Zealand.',
    image: '/images/news/04,08.webp'
  },
  {
    id: 5,
    slug: 'ruipro-hdmi-2-1-aoc-15m-passed-atc-testing',
    date: 'September 14th, 2021',
    title: 'RUIPRO HDMI 2.1 AOC Cable 15m Passed HDMI Forum ATC Testing',
    category: 'Product Updates',
    excerpt: 'RUIPRO R&D team achieves official HDMI Forum ATC certification for 15-meter optical cable runs.',
    content: 'After extensive work from the RUIPRO R&D engineering team, our 15m HDMI 2.1 AOC cable has passed HDMI Forum ATC testing. As one of the premier optical cable brands globally, this independent laboratory certificate proves the uncompromising quality, low EMI, and uncompressed 48Gbps transmission of our long-distance fiber optic cables.',
    image: '/images/news/05.jpg'
  },
  {
    id: 6,
    slug: 'ruipro-8k-gen3c-version-48gbps-released',
    date: 'February 12th, 2021',
    title: 'RUIPRO Released 8K GEN3/C Version 48Gbps Cable',
    category: 'Product Updates',
    excerpt: 'Support for NVIDIA 3080/3090 GPUs, LG OLED TVs, PS5, and Xbox Series X with full 4K@120Hz 12-bit RGB 4:4:4.',
    content: 'RUIPRO released the 8K GEN3/C version supporting 48Gbps, 4K@120Hz, Dynamic HDR, VRR, and 12-bit RGB 4:4:4 color. Designed specifically to resolve compatibility hurdles with NVIDIA RTX 3080/3090 GPUs, LG CX/C9 OLED displays, and next-generation gaming consoles.',
    image: '/images/news/06.jpg'
  },
  {
    id: 7,
    slug: 'ruipro-certified-hdmi-2-1-copper-cable',
    date: 'January 20th, 2021',
    title: 'RUIPRO Certified HDMI 2.1 Copper Cable Series Announced',
    category: 'Product Updates',
    excerpt: 'High-bandwidth certified copper cables in 1m, 2m, 3m, and 5m lengths for short-run desktop and rack connections.',
    content: 'RUIPRO is fast becoming a favorite HDMI cable choice for home theater enthusiasts. We have added Certified HDMI 2.1 Copper Cables to our range. Suitable for high-bandwidth 8K transmission and 4K@120Hz gaming over short distances (1m to 5m), featuring alloy shells and exceptionally low EMI interference.',
    image: '/images/news/14.jpg'
  },
  {
    id: 8,
    slug: 'ezyhd-won-highest-sales-award-2020',
    date: 'December 23rd, 2020',
    title: 'EZYHD Won the Ruipro Highest Sales Distributor Award for 2020',
    category: 'Company News',
    excerpt: 'Australia distributor EZYHD sets record-breaking sales volumes for RUIPRO optical cables.',
    content: 'EZYHD has won the Ruipro Annual Distributor Award for 2020 with the highest sales volume of all global distributors. We thank the EZYHD team for their tireless advocacy of fiber optic technology and exceptional customer guidance.',
    image: '/images/news/04,08.webp'
  },
  {
    id: 9,
    slug: 'best-hdmi-cables-ps5-xbox-video-review',
    date: 'November 28th, 2020',
    title: 'Best HDMI Cables for PS5 & Xbox! RUIPRO 8K/4K HDMI 2.1 Fiber Review',
    category: 'Reviews & Media',
    excerpt: 'Independent gaming hardware video testing RUIPRO optical cables on PlayStation 5 and Xbox Series X.',
    content: 'In-depth video analysis and speed benchmark testing the RUIPRO 8K/4K HDMI 2.1 Fiber Optic cable with next-gen PlayStation 5 and Xbox Series X consoles. Demonstrates zero input lag, full 4K@120Hz operation, and HDR stability.',
    youtubeId: '78TtbTkGr1E'
  },
  {
    id: 10,
    slug: 'ezyhd-won-best-distributor-2019',
    date: 'November 9th, 2019',
    title: 'EZYHD Won the Best Distributor of 2019 Award',
    category: 'Company News',
    excerpt: 'Recognizing outstanding dedication to customer service and technical excellence in Oceania.',
    content: 'EZYHD led the field of distributors worldwide in sales in 2019, following their victory in 2018. A trusted distributor with enthusiastic recommendations across Australia and New Zealand.',
    image: '/images/news/10,15.jpg'
  },
  {
    id: 11,
    slug: 'ultimate-hdmi-cable-ruipro-review-unboxing',
    date: 'June 29th, 2019',
    title: 'The Ultimate HDMI Cable? Ruipro Review & Unboxing',
    category: 'Reviews & Media',
    excerpt: 'Comprehensive unboxing and real-world signal testing over long distances.',
    content: 'A comprehensive video review examining cable construction, connector tolerances, and picture quality benchmarks over long distance runs.',
    youtubeId: '2OpmTQCEjsQ'
  },
  {
    id: 12,
    slug: 'ruipro-4k-fiber-hdmi-review-picture-quality',
    date: 'April 9th, 2019',
    title: 'Ruipro 4K Fiber HDMI Review - Best Picture Quality?',
    category: 'Reviews & Media',
    excerpt: 'Evaluating optical transmission purity against conventional copper HDMI cables.',
    content: 'Detailed laboratory evaluation demonstrating signal clarity and zero bit-error rates of RUIPRO active optical cables on high-end 4K HDR displays.',
    youtubeId: 'UDi7-Yd9wUQ'
  },
  {
    id: 13,
    slug: 'winner-for-highest-sales-in-2018',
    date: 'January 24th, 2019',
    title: 'The Winner for the Highest Sales in 2018 Announced',
    category: 'Company News',
    excerpt: 'EZYHD recognized for exceptional market leadership in Australia.',
    content: 'As the winner for highest sales of all Ruipro distributors worldwide in 2018, EZYHD has demonstrated astounding market penetration across Australia due to cable quality and professional advice.',
    image: '/images/news/Rui-Award12-17-12-17-14-42-52-300x216.png'
  },
  {
    id: 14,
    slug: 'ruipro-8k-fiber-hdmi-cable-released-2019',
    date: 'January 11th, 2019',
    title: 'RUIPRO 8K Fiber HDMI Cable Released in January 2019',
    category: 'Product Updates',
    excerpt: 'Pioneering early 8K fiber optic technology for ultra-high-definition future-proofing.',
    content: 'RUIPRO officially released the RUIPRO 8K Fiber HDMI Cable in January 2019, pioneering long-distance optical bandwidth for the emerging 8K ecosystem.',
    image: '/images/news/14.jpg'
  },
  {
    id: 15,
    slug: 'recipient-of-2018-highest-sales-award',
    date: 'December 27th, 2018',
    title: 'The Recipient of 2018 Highest Sales Award Worldwide',
    category: 'Company News',
    excerpt: 'EZYHD honors mark the establishment of RUIPRO brand leadership in Oceania.',
    content: 'The recipient of this years highest sales award worldwide goes to EZYHD, our Ruipro distributor in Australia and NZ. We thank them for their mighty sales effort.',
    image: '/images/news/10,15.jpg'
  },
  {
    id: 16,
    slug: 'ruipro-4k-fiber-hdmi-cable-unboxing-long-solution',
    date: 'July 1st, 2018',
    title: 'RUIPRO 4K Fiber HDMI Cable Unboxing: The Long Cable Solution!',
    category: 'Reviews & Media',
    excerpt: 'Practical demonstration of installing optical cables in ceiling cavities and long runs.',
    content: 'Hands-on unboxing and installation walkthrough demonstrating how RUIPRO active optical cables resolve distance limitations in custom home theaters.',
    youtubeId: 'XoCwExeosx8'
  },
  {
    id: 17,
    slug: 'test-cable-hdmi-2-0-ruipro-12-metros',
    date: 'May 22nd, 2018',
    title: 'TEST Cable HDMI 2.0 RUIPRO 12 Metros 4K 60Hz Croma 4:4:4 Prueba Superada!',
    category: 'Reviews & Media',
    excerpt: 'Spanish language laboratory stress-test of RUIPRO 12m optical cable under full 4:4:4 chroma load.',
    content: 'Comprehensive testing in Spanish showcasing flawless 4K 60Hz 4:4:4 chroma transmission over 12 meters with zero frame artifacts or sparkle errors.',
    youtubeId: '0aRDNsuUKXY'
  }
];

export const APPLICATIONS = [
  {
    id: 'app-1',
    title: 'High-End Home Theaters',
    description: 'Connect 4K/8K projectors and OLED displays to distant equipment racks with zero signal flicker and full Dolby Atmos reproduction.',
    image: '/images/application/home theater.jpg'
  },
  {
    id: 'app-2',
    title: 'Commercial Boardrooms & AV',
    description: 'Reliable long-distance optical routing across conference rooms, auditoriums, and video walls with zero interference.',
    image: '/images/application/conference.jpg'
  },
  {
    id: 'app-3',
    title: 'Broadcast & Production Studios',
    description: 'Zero frame dropping, uncompressed 12-bit color transmission, and rugged armored protection for demanding live studio environments.',
    image: '/images/application/studio.jpg'
  },
  {
    id: 'app-4',
    title: 'Medical Visualization & Command Centers',
    description: 'Immunity to high electromagnetic fields in medical imaging suites and surgical displays where signal fidelity is critical.',
    image: '/images/application/Medical scene.jpg'
  }
];
