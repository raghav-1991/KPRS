// Content for the remaining KPRS pages – facts taken from https://kprs.in/
// (about, infrastructure, certificate, furnace, dry, distribution, guidelines, clients,
// gallery, events, careers). Copy is lightly edited for the new layout.
//
// Images that already ship with the project are imported locally. The certificate, gallery,
// event and extra product photos came from kprs.in/images/: they are now optimised copies
// (WebP, max 1600 px, each under 200 KB) in public/images/, same folders and file names –
// see `kp()` below. Keep new images under 200 KB too.

import heroBuilding from '@/assets/images/kprs/hero-building-2400.webp';
import heroBuildingSm from '@/assets/images/kprs/hero-building-1280.webp';
import heroTransformer from '@/assets/images/kprs/hero-transformer-2400.webp';
import heroTransformerSm from '@/assets/images/kprs/hero-transformer-1280.webp';
import welcomeHall from '@/assets/images/kprs/welcome-hall.webp'; // same photo as the home page Welcome section (1200×780)
import pageServices from '@/assets/images/kprs/page-services.webp';
import pageServicesSm from '@/assets/images/kprs/page-services-1000.webp';
import pageProcess from '@/assets/images/kprs/page-process.webp';
import pageProcessSm from '@/assets/images/kprs/page-process-1000.webp';
import productPower from '@/assets/images/kprs/product-power.webp';
import productFurnace from '@/assets/images/kprs/product-furnace.webp';
import productDry from '@/assets/images/kprs/product-dry.webp';
import productDistribution from '@/assets/images/kprs/product-distribution.webp';
import productStandards from '@/assets/images/kprs/product-standards.webp';
import aboutImg from '@/assets/images/kprs/about.jpg';
import processTesting from '@/assets/images/kprs/process-testing.webp';
import processWinding from '@/assets/images/kprs/process-winding.webp';
import processDrying from '@/assets/images/kprs/process-drying.webp';
import processFinal from '@/assets/images/kprs/process-final-assembly.webp';
import gallery25mva from '@/assets/images/kprs/power-gallery-25mva.webp';

// Building banner: framed from near the top, centred on the KPRS sign on the roof (object-position)
const buildingBanner = { lg: heroBuilding, sm: heroBuildingSm, pos: '60% 16%' };

/**
 * Optimised local copy of a kprs.in image: kp('gallery/13.jpg') -> '/images/gallery/13.webp'
 * (public/images/gallery/13.webp; spaces etc. encoded).
 */
export const kp = (path) => `/images/${encodeURI(path.replace(/\.(jpe?g|png)$/i, '.webp'))}`;

export const moreBanners = {
  about: buildingBanner,
  infrastructure: buildingBanner, // same banner as About us
  certificate: { lg: pageProcess, sm: pageProcessSm },
  furnace: { lg: pageProcess, sm: pageProcessSm },
  dry: { lg: pageServices, sm: pageServicesSm },
  distribution: { lg: heroTransformer, sm: heroTransformerSm },
  guidelines: buildingBanner,
  clients: { lg: pageServices, sm: pageServicesSm },
  gallery: { lg: heroTransformer, sm: heroTransformerSm },
  events: buildingBanner,
  careers: buildingBanner,
};

// ------------------------------------------------------------------ About us
// Text from the KPRS company profile (KPRS INTRO - 2.pdf); the quality policy is from kprs.in/about.php
export const aboutPage = {
  image: aboutImg,
  sideImage: welcomeHall,
  sideImageRatio: '1200 / 780',
  sideImageAlt: 'Overhead view of the KPRS transformer production hall with its gantry crane, Bengaluru',
  heroText:
    'Engineering reliable power solutions and building trust since 1992 – Distribution & Power Transformers from 63 kVA to 50 MVA and up to 220 kV class.',
  title: 'About Kiran Power Rectification Services Pvt. Limited',
  intro: [
    'Established in 1992, Kiran Power Rectification Services Pvt. Limited is an experienced transformer manufacturing company dedicated to delivering reliable and customised electrical power solutions.',
    'Under the guidance and leadership of our directors, Sri R. Rama Rao and Sri R. Sujatha, the company has developed its presence in the transformer manufacturing industry through its commitment to quality, customer satisfaction and continuous improvement.',
    'We specialise in the manufacturing of Distribution and Power Transformers, with manufacturing capabilities ranging from 63 kVA to 50 MVA and up to 220 kV class. Understanding that every industrial and infrastructure project has unique electrical requirements, we focus on providing customised transformer solutions designed around specific customer and application needs.',
  ],
  belief:
    "We believe that a transformer is more than an electrical product – it is an essential part of our customer's operations, productivity and growth.",
  badges: ['BIS Licensed', 'ISO 9001 Certified', 'MSME & SSI Registered', 'Star Rated Transformers'],
  // Manufacturing capabilities
  stats: [
    { value: 1992, start: 1950, label: 'Established' },
    { value: 63, suffix: ' kVA', label: 'Starting Capacity' },
    { value: 50, suffix: ' MVA', label: 'Maximum Capacity' },
    { prefix: 'Up to', value: 220, suffix: ' kV', label: 'Voltage Class' },
  ],
  capabilities: {
    text: [
      'We cater to diverse electrical power requirements by offering transformer manufacturing solutions across a broad capacity and voltage range.',
      'Our focus is on delivering products that meet the specific electrical, technical and operational requirements of each project.',
    ],
    range: [
      { label: 'Distribution Transformers', icon: 'bi-diagram-3', to: '/distribution-transformer' },
      { label: 'Power Transformers', icon: 'bi-lightning-charge', to: '/power-transformer' },
      { label: 'Furnace Transformers', icon: 'bi-fire', to: '/furnace-duty-transformer' },
      { label: 'Solar Transformers', icon: 'bi-sun' },
      { label: 'Dry Type Transformers', icon: 'bi-shield-check', to: '/dry-type-transformer' },
      { label: 'Special Type Transformers', icon: 'bi-gear-wide-connected' },
    ],
  },
  directors: ['Sri R. Rama Rao', 'Sri R. Sujatha'],
  leadership: {
    title: 'Leadership That Builds Trust and Drives Progress',
    text: [
      'Since its establishment in 1992, Kiran Power Rectification Services Pvt. Limited has progressed with the guidance, vision and support of its directors, Sri R. Rama Rao and Sri R. Sujatha.',
      "Their leadership and commitment have been instrumental in building the company's foundation and guiding its journey in the transformer manufacturing industry.",
      'We continue to move forward with a focus on quality, customer relationships and dependable engineering solutions.',
    ],
  },
  vision:
    'To establish Kiran Power Rectification Services Pvt. Limited as a trusted and respected name in the transformer manufacturing industry, recognised for quality, engineering capabilities and customer satisfaction in India and international markets.',
  mission:
    'To manufacture dependable and customised transformer solutions by focusing on quality, technical excellence, continuous improvement, timely delivery and responsive customer support.',
  values: [
    { icon: 'bi-award', title: 'Quality and reliability' },
    { icon: 'bi-emoji-smile', title: 'Customer satisfaction' },
    { icon: 'bi-shield-check', title: 'Integrity and transparency' },
    { icon: 'bi-cpu', title: 'Technical excellence' },
    { icon: 'bi-truck', title: 'Commitment to delivery' },
    { icon: 'bi-people', title: 'Long-term relationships' },
  ],
  whyIntro:
    'We believe that quality, reliability and customer support are the foundations of a successful manufacturing partnership. Here is what makes Kiran Power Rectification Services Pvt. Limited a dependable choice:',
  why: [
    {
      icon: 'bi-hourglass-split',
      title: 'Experience Since 1992',
      text: 'More than three decades of experience in the transformer manufacturing industry, backed by strong leadership and customer relationships.',
    },
    {
      icon: 'bi-patch-check',
      title: 'Quality Commitment',
      text: 'A strong focus on quality throughout manufacturing, inspection and delivery, supported by our quality management credentials.',
    },
    {
      icon: 'bi-rulers',
      title: 'Custom-Built Solutions',
      text: 'Transformers designed and manufactured to suit individual customer specifications, technical requirements and project applications.',
    },
    {
      icon: 'bi-bar-chart-steps',
      title: 'Wide Manufacturing Capability',
      text: 'Distribution and Power Transformers from 63 kVA to 50 MVA and up to 220 kV class.',
    },
    {
      icon: 'bi-calendar-check',
      title: 'Timely Delivery',
      text: 'We understand the importance of project schedules and work towards delivering products within agreed timelines.',
    },
    {
      icon: 'bi-tools',
      title: 'Servicing and Technical Support',
      text: 'Our commitment does not end with product delivery. We provide servicing and technical support to help customers address their transformer-related requirements.',
    },
  ],
  quality: {
    text: [
      'At Kiran Power Rectification Services Pvt. Limited, quality is an integral part of our manufacturing philosophy.',
      'We understand that transformer performance and reliability are critical to industrial operations and electrical infrastructure. Therefore, we place importance on quality-focused manufacturing practices, inspection and testing.',
      'Our objective is to maintain quality and consistency while meeting the applicable technical specifications and requirements of our customers.',
    ],
    credentials: [
      { code: 'ISO 9001', text: 'Quality Management System' },
      { code: 'BIS', text: 'Bureau of Indian Standards credentials' },
      { code: 'IEC', text: 'International Electrotechnical Commission standards' },
    ],
  },
  industries: {
    text: 'We work towards meeting the transformer requirements of customers across various sectors and project categories.',
    sectors: [
      { icon: 'bi-buildings', title: 'Industrial Manufacturing', text: 'Power requirements for industrial facilities.' },
      { icon: 'bi-cone-striped', title: 'EPC Companies', text: 'Transformer solutions for engineering and infrastructure projects.' },
      { icon: 'bi-plug', title: 'Electrical Contractors', text: 'Products for electrical installation and project requirements.' },
      { icon: 'bi-lightning', title: 'Power Infrastructure', text: 'Transformer requirements for power distribution infrastructure.' },
    ],
    customers: [
      'Industrial organisations',
      'Electrical contractors',
      'EPC contractors and companies',
      'Infrastructure developers',
      'Project consultants and electrical engineering firms',
    ],
    reach: 'We serve customers across India and international markets.',
  },
  cta: {
    title: 'Need a Reliable Transformer Manufacturing Partner?',
    text: 'With manufacturing capabilities from 63 kVA to 50 MVA and up to 220 kV class, we welcome enquiries from industries, EPC companies, contractors and international customers.',
  },
  qualityPolicy: [
    {
      icon: 'bi-clipboard-check',
      title: 'Customer requirements',
      text: 'Understand and meet the stated and implied requirements of every customer.',
    },
    { icon: 'bi-emoji-smile', title: 'Customer satisfaction', text: 'Make customer satisfaction the measure of everything we do.' },
    { icon: 'bi-sliders', title: 'Process control', text: 'Control each manufacturing process with stage inspections and records.' },
    { icon: 'bi-truck', title: 'On-time delivery', text: 'Deliver products and services to the agreed schedule.' },
    { icon: 'bi-graph-up-arrow', title: 'Continual improvement', text: 'Keep improving our products, processes and quality system.' },
    { icon: 'bi-people', title: 'Teamwork', text: 'Work together across design, production, testing and service.' },
    { icon: 'bi-globe2', title: 'Standards compliance', text: 'Comply with the relevant national and international standards.' },
    { icon: 'bi-patch-check', title: 'ISO requirements', text: 'Maintain an effective quality management system in line with ISO.' },
  ],
};

// ------------------------------------------------------------------ Infrastructure (infrastructure.php)
export const infrastructurePage = {
  // same photo as the About us "Who we are" section (shown whole, 1200×780)
  image: welcomeHall,
  imageRatio: '1200 / 780',
  imageAlt: 'Overhead view of the KPRS transformer production hall with its gantry crane, Bengaluru',
  intro: [
    'Our manufacturing unit is located in the Bommasandra Industrial Area, Bengaluru, and we are in the process of augmenting our capacity to manufacture power transformers up to 220 kV class.',
  ],
  highlights: [
    { value: '14,000', unit: 'sq ft', label: 'Total Area' },
    { value: '40,000+', unit: 'sq ft', label: 'Covered Area' },
    { prefix: 'Up to', value: '220', unit: 'kV', label: 'Capacity Expansion' },
  ],
  features: [
    {
      icon: 'bi-pencil-square',
      title: 'Design & engineering',
      text: 'An in-house design team for HV transformers, using our own software for transformer design.',
      image: kp('infrastructure/office-design.webp'),
    },
    {
      icon: 'bi-diagram-3',
      title: 'Resource planning',
      text: 'Software-based planning for enquiries, orders, purchasing, inventory and sales reporting.',
      image: kp('infrastructure/office-planning.webp'),
    },
    {
      icon: 'bi-gear-wide-connected',
      title: 'In-house production',
      text: 'Assemblies and sub-assemblies are made in-house with stage inspections, by a cross-trained team.',
      image: kp('infrastructure/shop-floor-5.webp'),
    },
    {
      icon: 'bi-grid-1x2',
      title: 'Flexible manufacturing',
      text: 'A flexible manufacturing layout that makes the best use of shop-floor space.',
      image: processTesting,
    },
  ],
  // Facility photos (lightbox gallery)
  gallery: [
    ['shop-floor-1', 'Production hall – overhead view'],
    ['shop-floor-crane', 'Production hall with E.O.T crane'],
    ['shop-floor-2', 'Core and coil assembly area'],
    ['shop-floor-3', 'Shop floor'],
    ['shop-floor-4', 'Winding and assembly bays'],
    ['shop-floor-5', 'Production hall'],
    ['office-design', 'Design & engineering office'],
    ['office-planning', 'Planning & administration office'],
  ].map(([file, title]) => ({ src: kp(`infrastructure/${file}.webp`), full: kp(`infrastructure/${file}.webp`), title })),
  machinery: [
    'E.O.T Cranes',
    'HV Winding Machines',
    'LV Winding Machines',
    'Heating Oven with Vacuum Drying Facility',
    'Bending & Punching Machine',
    'Band Saw Machine',
    'Drilling Machine',
    'Welding Transformers',
    'Vacuum Filter Machine',
    'Fabricated Oil Storage Tank',
    'Underground Storage Tank',
    'Bench Grinder',
    'Insulation Cutting Machine',
    'Painting Booth',
  ],
  testing: [
    'Ratio Meter',
    'Megger',
    'Micro Ohm Meter',
    'Power Analyser',
    'High Voltage Test Transformer – 70 kV & 170 kV',
    'Motor Generator Set for High Frequency',
    'Intermediate Transformer',
    'Dimmer Stat',
    'BDV Tester',
    'Air Compressor',
    'Micrometer',
    'Vernier Caliper',
    'Steel Scale & Tape',
    'Pressure Gauges',
    'Flow Meter',
    'Oil Filtration System',
  ],
  photo: kp('PROCESS-LOWER-IMAGE.jpg'),
};

// ------------------------------------------------------------------ Certificates (certificate.php)
const cert = (path, title, group, date) => ({ src: kp(path), full: kp(path), title, sub: date || group, group });
export const certificatePage = {
  intro:
    'KPRS manufactures ISI licensed, BIS approved and star rated transformers. Our quality system is ISO 9001 certified, and our transformers are approved by the state electricity supply companies.',
  groups: ['ISO', 'KSPCB', 'NSIC', 'Udyam'],
  items: [
    cert('certificate/iso-2026-2029.webp', 'ISO 9001:2015 Certificate', 'ISO', 'Valid till 04.10.2029'),
    cert('certificate/kspcb-consent.webp', 'KSPCB Consent for Operation', 'KSPCB', 'Valid till 31.12.2040'),
    cert('certificate/nsic-1.webp', 'NSIC – Government Purchase Enlistment', 'NSIC', 'Valid till 23.09.2028'),
    cert('certificate/udyam-2026-27.webp', 'Udyam Registration Certificate', 'Udyam', 'MSME · 2026-27'),
  ],
  pdf: 'https://kprs.in/images/KPRS%20Transformers%20approved%20by%20BIS%20%26%20BEE.pdf',
};

// ------------------------------------------------------------------ Products (furnace / dry / distribution)
const g = (thumb, full, alt) => ({ src: kp(`gallery/${thumb}`), full: kp(`gallery/${full || thumb}`), title: alt });

export const productPages = {
  furnace: {
    title: 'Furnace Duty Transformer',
    highlight: ['Transformer'],
    eyebrow: 'Products',
    heroText:
      'Built to deliver the very high currents that furnaces need to melt metal – and to survive the short circuits that come with it.',
    image: productFurnace,
    intro: [
      'Furnace duty transformers supply high current to melt metal in the crucible of a furnace. During charging and discharging the transformer sees frequent short circuits, so it has to be designed for far tougher duty than a normal transformer.',
      'KPRS furnace transformers are built with protection between the windings against surges, and every rating, voltage class and vector group is designed around the customer’s furnace application.',
    ],
    highlights: [
      { value: '63 – 2500', unit: 'kVA', label: 'Product Range' },
      { value: '50', unit: 'Hz', label: 'Frequency' },
      { value: 'Custom', unit: '', label: 'Design' },
    ],
    specs: [
      { label: 'Product Range', value: '63 kVA to 2500 kVA – customisable' },
      { label: 'Voltage Class', value: 'Suitable for the application' },
      { label: 'Cooling', value: 'Oil cooled / Forced oil cooled' },
      { label: 'Type', value: 'Off-load rotary switch' },
      { label: 'Frequency', value: '50 Hz' },
      { label: 'Vector Group', value: 'Suitable for the application' },
    ],
    features: [
      { icon: 'bi-fire', title: 'High-current duty', text: 'Designed to deliver the high currents needed for melting.' },
      { icon: 'bi-shield-check', title: 'Surge protection', text: 'Protection between windings against surges and short circuits.' },
      { icon: 'bi-thermometer-half', title: 'Oil / forced oil cooling', text: 'Cooling chosen for the furnace duty cycle.' },
      { icon: 'bi-sliders', title: 'Built to specification', text: 'Voltage class and vector group to suit each application.' },
    ],
    gallery: [
      { src: productFurnace, full: productFurnace, title: 'Furnace Duty Transformer' },
      g('Furnace Duty Transformer (1).jpg', 'Furnace Duty Transformer1 (7).jpg', 'Furnace Duty Transformer'),
      g('Furnace Duty Transformer (2).jpg', 'Furnace Duty Transformer(2).jpg', 'Furnace Duty Transformer'),
      g('Furnace Duty Transformer (3).jpg', 'Furnace Duty Transformer1 (3).jpg', 'Furnace Duty Transformer'),
    ],
  },
  dry: {
    title: 'Dry Type Transformer',
    highlight: ['Transformer'],
    eyebrow: 'Products',
    heroText: 'Fire-resistant, low-maintenance ‘F’ and ‘H’ class transformers for buildings where safety comes first.',
    image: productDry,
    intro: [
      'KPRS manufactures ‘F’ and ‘H’ class dry type transformers conforming to IS 11171. They are housed in ventilated enclosures and can be terminated with bare bushings, cable boxes or bus ducts.',
      'With no oil to maintain and excellent fire resistance, dry type transformers are the recommended choice for hotels, commercial complexes and multi-storey buildings.',
    ],
    highlights: [
      { value: '63 – 2000', unit: 'kVA', label: 'Product Range' },
      { value: '11', unit: 'kV', label: 'Voltage Class' },
      { value: 'F / H', unit: 'Class', label: 'Insulation' },
    ],
    specs: [
      { label: 'Product Range', value: '63 kVA to 2000 kVA – with and without OLTC' },
      { label: 'Voltage Class', value: '11000 V / 433 V' },
      { label: 'Cooling', value: 'Air cooled' },
      { label: 'Frequency', value: '50 Hz' },
      { label: 'Vector Group', value: 'As per customer requirement' },
      { label: 'Reference Standard', value: 'IS 11171' },
    ],
    features: [
      { icon: 'bi-fire', title: 'Fire resistant', text: 'No oil – safe for occupied buildings.' },
      { icon: 'bi-wrench', title: 'Low maintenance', text: 'Minimal routine maintenance over its life.' },
      { icon: 'bi-box', title: 'Ventilated enclosure', text: 'Housed in a ventilated protective enclosure.' },
      { icon: 'bi-plug', title: 'Flexible termination', text: 'Bare bushings, cable boxes or bus ducts.' },
    ],
    applications: ['Hotels', 'Commercial complexes', 'Multi-storey buildings', 'Indoor substations'],
    gallery: [
      { src: productDry, full: productDry, title: 'Dry Type Transformer' },
      g('Dry Type Transformer.jpg', '3R4A9743.jpg', 'Dry Type Transformer'),
    ],
  },
  distribution: {
    title: 'Distribution Transformer',
    highlight: ['Transformer'],
    eyebrow: 'Products',
    heroText:
      'Oil-filled distribution transformers from 63 kVA to 2500 kVA, supporting efficient power distribution across industrial, commercial and infrastructure applications.',
    image: productDistribution,
    intro: [
      'Designed to support efficient electrical power distribution across industrial, commercial and infrastructure applications. KPRS distribution transformers are of oil-filled construction with aluminium or copper windings, in ratings starting from 63 kVA – application-oriented and customised to customer requirements.',
      'We manufacture energy efficient, BEE star rated transformers to the levels set by IS 1180, with off-load or on-load tap changing to suit each customer.',
    ],
    highlights: [
      { value: '63 – 2500', unit: 'kVA', label: 'Product Range' },
      { value: '33', unit: 'kV', label: 'Voltage Class' },
      { value: '17', unit: 'Position', label: 'On-Load Type' },
    ],
    specs: [
      { label: 'Product Range', value: '63 kVA to 2500 kVA – customisable' },
      { label: 'Voltage Class', value: 'Primary: 11, 22, 33 kV · Secondary: 433 V – or any voltage class to suit' },
      { label: 'Cooling', value: 'Oil cooled / Air cooled' },
      { label: 'Type', value: 'Off-load: 5, 7, 9 position · On-load: 9, 11, 17 position – as per customer requirement' },
      { label: 'Frequency', value: '50/60 Hz' },
      { label: 'Vector Group', value: 'As per IS 1180 and IS 2026' },
    ],
    features: [
      { icon: 'bi-lightning-charge', title: 'Energy efficient', text: 'BEE star rated designs as per IS 1180.' },
      { icon: 'bi-droplet', title: 'Oil-filled construction', text: 'Robust, proven oil-immersed design.' },
      { icon: 'bi-bezier2', title: 'Aluminium or copper', text: 'Winding material to suit the application.' },
      { icon: 'bi-toggles', title: 'Off-load or OLTC', text: 'Off-load or on-load tap changing.' },
    ],
    gallery: [
      { src: productDistribution, full: productDistribution, title: 'Distribution Transformer' },
      g('Distribution Transformer1sm.jpg', 'Distribution Transformer1.jpg', 'Distribution Transformer'),
      g('Distribution Transformer3.jpg', 'Distribution Transformer2.jpg', 'Distribution Transformer'),
    ],
  },
};

// Product cards used in "Other products" strips
export const productLinks = [
  { key: 'power', title: 'Power Transformer', to: '/power-transformer', image: productPower },
  { key: 'furnace', title: 'Furnace Duty Transformer', to: '/furnace-duty-transformer', image: productFurnace },
  { key: 'dry', title: 'Dry Type Transformer', to: '/dry-type-transformer', image: productDry },
  { key: 'distribution', title: 'Distribution Transformer', to: '/distribution-transformer', image: productDistribution },
];

// ------------------------------------------------------------------ Standards & guidelines (guidelines.php)
export const guidelinesPage = {
  image: productStandards,
  intro:
    'Every KPRS transformer is designed, manufactured and tested to the relevant Indian and international standards – with energy efficiency built in from the start.',
  standards: [
    {
      code: 'BEE',
      title: 'Bureau of Energy Efficiency',
      text: 'Energy efficient transformers manufactured to the efficiency levels recommended by BEE.',
      icon: 'bi-stars',
    },
    {
      code: 'IS 1180',
      title: 'IS 1180 : 2014 (with amendments)',
      text: 'Energy efficiency levels for distribution transformers as recommended under IS 1180.',
      icon: 'bi-lightning-charge',
    },
    {
      code: 'IS 2026',
      title: 'IS 2026 – Power Transformers',
      text: 'The Indian standard for power transformers, followed for design and routine testing.',
      icon: 'bi-journal-check',
    },
  ],
  // also referenced on power.php / dry.php / process.php
  related: [
    { code: 'IEC 60076', text: 'International standard for power transformers' },
    { code: 'IS 11171', text: 'Dry type transformers' },
    { code: '100% routine testing', text: 'Every transformer, as per IS 2026 and IS 1180' },
  ],
  testing: processTesting,
};

// ------------------------------------------------------------------ Gallery (gallery.php)
const gp = (file, title, sub, group) => ({ src: kp(`gallery/thumb/${file}`), full: kp(`gallery/${file}`), title, sub, group });
const gn = (thumb, full, title, group) => ({ src: kp(`gallery/${thumb}`), full: kp(`gallery/${full}`), title, group });
export const galleryPage = {
  intro: 'A look at KPRS transformers on our shop floor and at customer sites in India and abroad.',
  // Featured projects, each with its photos as on kprs.in/gallery.php (grid: the small copy; popup: the 1600 px copy)
  projects: [
    { name: 'Super Chepe, Nepal', rating: '12.75 MVA, 33 kV', photos: ['super-chepe1.jpg', 'super-chepe2.jpg'] },
    { name: 'SomPower Bocado, Somaliland', rating: '6.3 MVA, 33 kV', photos: ['som-power1.jpg', 'som-power2.jpg'] },
    { name: 'Ugar Sugar Works Ltd', rating: '2.5 MVA, 11/0.433 kV', photos: ['ugar-sugar1.jpg', 'ugar-sugar2.jpg', 'ugar-sugar3.jpg'] },
  ].map((p) => ({ ...p, items: p.photos.map((f) => ({ src: kp(`gallery/${f}`), full: kp(`gallery/thumb/${f}`), title: p.name, sub: p.rating })) })),
  items: [
    // New site and factory photos
    {
      src: kp('gallery/kprs-site-1.webp'),
      full: kp('gallery/kprs-site-1.webp'),
      title: 'KPRS Power Transformer',
      sub: 'Site installation',
      group: 'Projects',
    },
    {
      src: kp('gallery/kprs-site-2.webp'),
      full: kp('gallery/kprs-site-2.webp'),
      title: 'KPRS Power Transformers',
      sub: 'Site installation',
      group: 'Projects',
    },
    {
      src: kp('gallery/kprs-site-3.webp'),
      full: kp('gallery/kprs-site-3.webp'),
      title: 'KPRS Power Transformer',
      sub: 'Substation installation',
      group: 'Projects',
    },
    gp('super-chepe1.jpg', 'Super Chepe, Nepal', '12.75 MVA, 33 kV', 'Projects'),
    gp('super-chepe2.jpg', 'Super Chepe, Nepal', '12.75 MVA, 33 kV', 'Projects'),
    gp('som-power1.jpg', 'SomPower Bocado, Somaliland', '6.3 MVA, 33 kV', 'Projects'),
    gp('som-power2.jpg', 'SomPower Bocado, Somaliland', '6.3 MVA, 33 kV', 'Projects'),
    gp('ugar-sugar1.jpg', 'Ugar Sugar Works Ltd', '2.5 MVA, 11/0.433 kV', 'Projects'),
    gp('ugar-sugar2.jpg', 'Ugar Sugar Works Ltd', '2.5 MVA, 11/0.433 kV', 'Projects'),
    gp('ugar-sugar3.jpg', 'Ugar Sugar Works Ltd', '2.5 MVA, 11/0.433 kV', 'Projects'),
    {
      src: kp('gallery/kprs-power-factory-1.webp'),
      full: kp('gallery/kprs-power-factory-1.webp'),
      title: 'Power Transformer',
      sub: 'Ready at the KPRS factory',
      group: 'Products',
    },
    {
      src: kp('gallery/kprs-power-factory-2.webp'),
      full: kp('gallery/kprs-power-factory-2.webp'),
      title: 'Power Transformer',
      sub: 'Ready at the KPRS factory',
      group: 'Products',
    },
    { src: gallery25mva, full: gallery25mva, title: '25 MVA Power Transformer', group: 'Products' },
    gn('Power-Tansfoemr2.jpg', 'Power-Tansfoemr2.jpg', 'Power Transformer', 'Products'),
    gn('powertransformer1.jpg', 'powertransformer1.jpg', 'Power Transformer', 'Products'),
    gn('Furnace Duty Transformer (1).jpg', 'Furnace Duty Transformer1 (7).jpg', 'Furnace Duty Transformer', 'Products'),
    gn('Furnace Duty Transformer (2).jpg', 'Furnace Duty Transformer(2).jpg', 'Furnace Duty Transformer', 'Products'),
    gn('Furnace Duty Transformer (3).jpg', 'Furnace Duty Transformer1 (3).jpg', 'Furnace Duty Transformer', 'Products'),
    gn('Dry Type Transformer.jpg', '3R4A9743.jpg', 'Dry Type Transformer', 'Products'),
    gn('Distribution Transformer1sm.jpg', 'Distribution Transformer1.jpg', 'Distribution Transformer', 'Products'),
    gn('Distribution Transformer3.jpg', 'Distribution Transformer2.jpg', 'Distribution Transformer', 'Products'),
    gn('IMG_9148_opt.jpg', 'IMG_9148.jpg', 'KPRS Transformer', 'Products'),
    gn('IMG_9083_opt.jpg', 'IMG_90831.jpg', 'KPRS Transformer', 'Products'),
    gn('ga.jpg', 'ga.jpg', 'KPRS Transformer', 'Products'),
    ...['13', '14', '15', '16', '19', '20', '21', '22', '28', '30', '31', '32', '35'].map((n) =>
      gn(`thumb/${n}.jpg`, `${n}.jpg`, 'KPRS Works', 'Works'),
    ),
  ],
  groups: ['Projects', 'Products', 'Works'],
};

// Home page "Gallery" corridor – 12 photos from the gallery above.
// src  = small 428×295 photo shown in the corridor (project photos: their main file, not the 1600 px `thumb/` copy)
// full = larger image opened in the popup (project photos: the 1600 px `thumb/` copy; others: same file as the Gallery page)
const hg = (src, full, title) => ({ src: kp(`gallery/${src}`), full: kp(`gallery/${full}`), title, alt: title });
export const homeGallery = [
  hg('super-chepe1.jpg', 'thumb/super-chepe1.jpg', 'Super Chepe, Nepal – 12.75 MVA, 33 kV'),
  hg('Power-Tansfoemr2.jpg', 'Power-Tansfoemr2.jpg', 'Power Transformer'),
  hg('som-power1.jpg', 'thumb/som-power1.jpg', 'SomPower Bocado, Somaliland – 6.3 MVA, 33 kV'),
  { src: gallery25mva, full: gallery25mva, title: '25 MVA Power Transformer', alt: '25 MVA Power Transformer' },
  hg('ugar-sugar1.jpg', 'thumb/ugar-sugar1.jpg', 'Ugar Sugar Works Ltd – 2.5 MVA, 11/0.433 kV'),
  hg('Furnace Duty Transformer (1).jpg', 'Furnace Duty Transformer1 (7).jpg', 'Furnace Duty Transformer'),
  hg('thumb/20.jpg', '20.jpg', 'KPRS Works'),
  hg('Dry Type Transformer.jpg', '3R4A9743.jpg', 'Dry Type Transformer'),
  hg('super-chepe2.jpg', 'thumb/super-chepe2.jpg', 'Super Chepe, Nepal – 12.75 MVA, 33 kV'),
  hg('Distribution Transformer3.jpg', 'Distribution Transformer2.jpg', 'Distribution Transformer'),
  hg('som-power2.jpg', 'thumb/som-power2.jpg', 'SomPower Bocado, Somaliland – 6.3 MVA, 33 kV'),
  hg('IMG_9148_opt.jpg', 'IMG_9148.jpg', 'KPRS Transformer'),
];

// Gallery page "glimpse" wheel – 12 real KPRS photos (sites, products, shop floor), shown as squares.
// full = the larger copy opened in the lightbox (same files as the gallery grid's popups)
const gw = (file, alt, full = file) => ({ src: kp(`gallery/${file}`), full: kp(`gallery/${full}`), alt, title: alt });
export const galleryWheel = [
  gw('kprs-site-1.webp', 'KPRS power transformer installed on site'),
  gw('super-chepe1.jpg', 'KPRS 12.75 MVA, 33 kV transformer at Super Chepe, Nepal', 'thumb/super-chepe1.jpg'),
  gw('Furnace Duty Transformer1 (7).jpg', 'KPRS furnace duty transformer'),
  gw('thumb/20.jpg', 'Transformer work on the KPRS shop floor', '20.jpg'),
  gw('som-power1.jpg', 'KPRS 6.3 MVA, 33 kV transformer at SomPower Bocado, Somaliland', 'thumb/som-power1.jpg'),
  gw('kprs-power-factory-1.webp', 'KPRS power transformer ready at the factory'),
  gw('Distribution Transformer1.jpg', 'KPRS distribution transformer'),
  gw('thumb/13.jpg', 'Transformer assembly at the KPRS factory', '13.jpg'),
  gw('ugar-sugar1.jpg', 'KPRS 2.5 MVA transformer at Ugar Sugar Works', 'thumb/ugar-sugar1.jpg'),
  gw('IMG_9148.jpg', 'KPRS transformer'),
  gw('kprs-site-3.webp', 'KPRS power transformer at a substation'),
  gw('thumb/31.jpg', 'Transformer work on the KPRS shop floor', '31.jpg'),
];

// ------------------------------------------------------------------ Events (events.php)
export const eventsPage = {
  intro: 'Exhibitions, celebrations and milestones from life at KPRS.',
  events: [
    {
      year: '2026',
      title: 'Industrial Visit by Students',
      tag: 'Industrial Visit',
      text: 'Engineering students visited the KPRS factory in Bommasandra for an industrial visit – a guided tour of the shop floor, the manufacturing and testing areas, and an interaction with our team.',
      // all 10 photos from the Events folders; first two show large
      images: [4, 5, 1, 2, 3, 6, 9, 7, 8, 10].map((n) => kp(`gallery/visit-2026-${n}.webp`)),
    },
    {
      year: '2022',
      title: 'Himalayan Hydro Expo 2022',
      tag: 'International Exhibition',
      text: 'KPRS participated in the Himalayan Hydro Expo 2022 international exhibition, showcasing our transformers for hydro power projects.',
      images: ['expo-2022-booth-1.webp', 'expo-2022-booth-2.webp', 'expo1.jpg', 'expo2.jpg', 'expo3.jpg'].map((f) => kp(`gallery/${f}`)),
    },
    {
      year: '2019',
      title: 'Dussehra Pooja 2019',
      tag: 'Celebration',
      text: 'The KPRS family came together on the shop floor to celebrate Dussehra Pooja.',
      images: ['2019a.png', '2019b.png', '2019c.png'].map((f) => kp(`gallery/${f}`)),
    },
    {
      year: '2018',
      title: 'Dussehra Pooja 2018',
      tag: 'Celebration',
      text: 'Dussehra Pooja celebrations at the KPRS factory in Bommasandra.',
      images: ['2018a.png', '2018b.png', '2018c.png', '2018d.png'].map((f) => kp(`gallery/${f}`)),
    },
  ],
};

// ------------------------------------------------------------------ Clients (clients.php)
export const clientsPage = {
  intro:
    'From utilities and EPC contractors to real estate developers, industries and hydro power projects – customers in India and abroad trust KPRS transformers.',
  stats: [
    { value: 36, suffix: '+', label: 'Trusted Clients' },
    { value: 98, suffix: '%', label: 'Happy Clients' },
    { value: 1992, start: 1950, label: 'Serving Since' },
  ],
};

// ------------------------------------------------------------------ Careers (careers.php)
export const careersPage = {
  intro:
    'Join a growing transformer manufacturer in Bengaluru. We are always happy to hear from engineers, technicians and professionals who take pride in quality work.',
  openingsNote:
    'There are no advertised openings right now, but we keep every application on file. Send us your details and CV and we will contact you when a suitable role opens up.',
  reasons: [
    {
      icon: 'bi-graph-up-arrow',
      title: 'A growing company',
      text: 'Around 20% growth a year and new capacity for power transformers up to 220 kV.',
    },
    { icon: 'bi-mortarboard', title: 'Training & cross-skilling', text: 'Our team is trained across functions on a flexible shop floor.' },
    { icon: 'bi-people', title: 'Teamwork', text: 'Design, production, testing and service working as one team.' },
    { icon: 'bi-award', title: 'Quality culture', text: 'BIS licensed, ISO certified – quality is part of every job.' },
  ],
  areas: [
    { icon: 'bi-pencil-square', title: 'Design & Engineering', image: processWinding },
    { icon: 'bi-gear-wide-connected', title: 'Production & Assembly', image: processFinal },
    { icon: 'bi-speedometer2', title: 'Testing & Quality', image: processTesting },
    { icon: 'bi-tools', title: 'Service & Maintenance', image: processDrying },
  ],
  positions: [
    'Design & Engineering',
    'Production & Assembly',
    'Testing & Quality',
    'Service & Maintenance',
    'Sales & Marketing',
    'Accounts & Administration',
    'Other',
  ],
};
