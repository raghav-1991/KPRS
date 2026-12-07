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
import welcomeFactory from '@/assets/images/kprs/welcome-factory.webp';
import welcomeFactorySm from '@/assets/images/kprs/welcome-factory-800.webp';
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

/**
 * Optimised local copy of a kprs.in image: kp('gallery/13.jpg') -> '/images/gallery/13.webp'
 * (public/images/gallery/13.webp; spaces etc. encoded).
 */
export const kp = (path) => `/images/${encodeURI(path.replace(/\.(jpe?g|png)$/i, '.webp'))}`;

export const moreBanners = {
  about: { lg: heroBuilding, sm: heroBuildingSm },
  infrastructure: { lg: welcomeFactory, sm: welcomeFactorySm },
  certificate: { lg: pageProcess, sm: pageProcessSm },
  furnace: { lg: pageProcess, sm: pageProcessSm },
  dry: { lg: pageServices, sm: pageServicesSm },
  distribution: { lg: heroTransformer, sm: heroTransformerSm },
  guidelines: { lg: welcomeFactory, sm: welcomeFactorySm },
  clients: { lg: pageServices, sm: pageServicesSm },
  gallery: { lg: heroTransformer, sm: heroTransformerSm },
  events: { lg: welcomeFactory, sm: welcomeFactorySm },
  careers: { lg: heroBuilding, sm: heroBuildingSm },
};

// ------------------------------------------------------------------ About us (about.php)
export const aboutPage = {
  image: aboutImg,
  sideImage: welcomeFactory,
  intro: [
    'Kiran Power Rectification Services Pvt. Ltd. (KPRS) is a Bengaluru-based transformer manufacturing and services company. We are BIS licensed, ISO certified and registered with MSME and SSI.',
    'KPRS designs and manufactures power transformers, distribution transformers and star rated energy efficient transformers, and builds custom designs to customer specifications. The company has been growing at around 20% a year and supplies transformers under the KPRS brand across southern India.',
    'KPRS was started to serve the power sector and later expanded into transformer manufacturing under the leadership of our promoter and director, Sri R. Rama Rao.',
  ],
  badges: ['BIS Licensed', 'ISO 9001 Certified', 'MSME & SSI Registered', 'Star Rated Transformers'],
  stats: [
    { value: 1992, start: 1950, label: 'Established' },
    { value: 20, suffix: '%', label: 'Yearly Growth' },
    { value: 98, suffix: '%', label: 'Happy Clients' },
    { value: 100, suffix: '%', label: 'Quality Services' },
  ],
  director: {
    name: 'Sri R. Rama Rao',
    role: 'Promoter & Director',
    message: [
      'Our growth plan is built on people, plant and partners. We are strengthening our design team, upgrading our manufacturing plant and testing facilities, and developing our vendor base so that every transformer we deliver meets the same high standard.',
      'With these investments we are expanding into new markets for power transformers while continuing to give our customers dependable products and service.',
    ],
  },
  vision: 'To give our customers value for money – transformers that are reliable, efficient and built to last.',
  mission: 'To help ensure an uninterrupted power supply to end users through quality products and responsive service.',
  qualityPolicy: [
    { icon: 'bi-clipboard-check', title: 'Customer requirements', text: 'Understand and meet the stated and implied requirements of every customer.' },
    { icon: 'bi-emoji-smile', title: 'Customer satisfaction', text: 'Make customer satisfaction the measure of everything we do.' },
    { icon: 'bi-sliders', title: 'Process control', text: 'Control each manufacturing process with stage inspections and records.' },
    { icon: 'bi-truck', title: 'On-time delivery', text: 'Deliver products and services to the agreed schedule.' },
    { icon: 'bi-graph-up-arrow', title: 'Continual improvement', text: 'Keep improving our products, processes and quality system.' },
    { icon: 'bi-people', title: 'Teamwork', text: 'Work together across design, production, testing and service.' },
    { icon: 'bi-globe2', title: 'Standards compliance', text: 'Comply with the relevant national and international standards.' },
    { icon: 'bi-patch-check', title: 'ISO requirements', text: 'Maintain an effective quality management system in line with ISO.' },
  ],
  principles: [
    { icon: 'bi-award', title: 'Quality as a habit', text: 'Quality is built in at every stage – not inspected in at the end.' },
    { icon: 'bi-mortarboard', title: 'Trained people', text: 'Regular training keeps our team skilled and multi-disciplined.' },
    { icon: 'bi-person-check', title: 'Vendors as partners', text: 'Long-term relationships with suppliers who share our standards.' },
    { icon: 'bi-heart', title: 'Customer first', text: 'A strong focus on customer satisfaction before and after delivery.' },
  ],
};

// ------------------------------------------------------------------ Infrastructure (infrastructure.php)
export const infrastructurePage = {
  image: welcomeFactory,
  intro: [
    'Our manufacturing unit is located in the Bommasandra Industrial Area, Bengaluru, and we are in the process of augmenting our capacity to manufacture power transformers of 132 kV class.',
  ],
  highlights: [
    { value: '14,000', unit: 'sq ft', label: 'Total Area' },
    { value: '40,000+', unit: 'sq ft', label: 'Covered Area' },
    { value: '132', unit: 'kV', label: 'Capacity Expansion' },
  ],
  features: [
    {
      icon: 'bi-pencil-square',
      title: 'Design & engineering',
      text: 'An in-house design team for HV transformers, using our own software for transformer design.',
      image: processWinding,
    },
    {
      icon: 'bi-diagram-3',
      title: 'Resource planning',
      text: 'Software-based planning for enquiries, orders, purchasing, inventory and sales reporting.',
      image: processDrying,
    },
    {
      icon: 'bi-gear-wide-connected',
      title: 'In-house production',
      text: 'Assemblies and sub-assemblies are made in-house with stage inspections, by a cross-trained team.',
      image: processFinal,
    },
    {
      icon: 'bi-grid-1x2',
      title: 'Flexible manufacturing',
      text: 'A flexible manufacturing layout that makes the best use of shop-floor space.',
      image: processTesting,
    },
  ],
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
  groups: ['BIS', 'BESCOM', 'MESCOM', 'CHESCOM', 'ISO', 'Star Rating', 'Other'],
  items: [
    cert('certificate/BIS LICENCE - 1small.jpg', 'ISI Licence', 'BIS'),
    cert('certificate/BIS Licencesmall.jpg', 'BIS Approved Certificate', 'BIS'),
    cert('certificate/endorsement-11.jpg', 'Bureau of Indian Standards', 'BIS'),
    cert('certificate/endorsement-9.jpg', 'Bureau of Indian Standards', 'BIS'),
    cert('certificate/endorsement-8.jpg', 'Bureau of Indian Standards', 'BIS'),
    cert('certi/1a.jpg', 'Bureau of Indian Standards', 'BIS'),
    cert('certi/2a.jpg', 'Bureau of Indian Standards', 'BIS'),
    cert('certificate/5.jpg', 'Bureau of Indian Standards', 'BIS'),
    cert('certificate/bescom2023.jpg', 'BESCOM Approval', 'BESCOM', '22.09.2023'),
    cert('certi/4.jpg', 'BESCOM Approval', 'BESCOM', '13.03.2018'),
    cert('certi/3.jpg', 'BESCOM Approval', 'BESCOM', '09.06.2017'),
    cert('certificate/13.jpg', 'MESCOM Approval Letter', 'MESCOM'),
    cert('certificate/14.jpg', 'MESCOM Approval Letter', 'MESCOM'),
    cert('certificate/11.jpg', 'CHESCOM Approval', 'CHESCOM'),
    cert('certificate/iso.jpg', 'ISO Certificate – 9001:2015', 'ISO'),
    cert('certificate/10.jpg', 'Star Rating Certificate', 'Star Rating'),
    cert('certificate/6.jpg', 'Approval Document', 'Other'),
    cert('certificate/7.jpg', 'Approval Document', 'Other'),
    cert('certificate/9.jpg', 'Approval Document', 'Other'),
    cert('certificate/1small.jpg', 'Approval Document', 'Other'),
    cert('certificate/2small.jpg', 'Approval Document', 'Other'),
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
    heroText: 'Built to deliver the very high currents that furnaces need to melt metal – and to survive the short circuits that come with it.',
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
    heroText: 'Oil-filled distribution transformers from 25 kVA to 2500 kVA that deliver power to industries and consumers.',
    image: productDistribution,
    intro: [
      'Distribution transformers deliver power to industries and consumers. KPRS distribution transformers are of oil-filled construction with aluminium or copper windings, in ratings from 25 kVA to 2500 kVA.',
      'We manufacture energy efficient, BEE star rated transformers to the levels set by IS 1180, with off-load or on-load tap changing to suit each customer.',
    ],
    highlights: [
      { value: '25 – 2500', unit: 'kVA', label: 'Product Range' },
      { value: '33', unit: 'kV', label: 'Voltage Class' },
      { value: '17', unit: 'Position', label: 'On-Load Type' },
    ],
    specs: [
      { label: 'Product Range', value: '25 kVA to 2500 kVA' },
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
  projects: [
    { name: 'Super Chepe, Nepal', rating: '12.75 MVA, 33 kV' },
    { name: 'SomPower Bocado, Somaliland', rating: '6.3 MVA, 33 kV' },
    { name: 'Ugar Sugar Works Ltd', rating: '2.5 MVA, 11/0.433 kV' },
  ],
  items: [
    gp('super-chepe1.jpg', 'Super Chepe, Nepal', '12.75 MVA, 33 kV', 'Projects'),
    gp('super-chepe2.jpg', 'Super Chepe, Nepal', '12.75 MVA, 33 kV', 'Projects'),
    gp('som-power1.jpg', 'SomPower Bocado, Somaliland', '6.3 MVA, 33 kV', 'Projects'),
    gp('som-power2.jpg', 'SomPower Bocado, Somaliland', '6.3 MVA, 33 kV', 'Projects'),
    gp('ugar-sugar1.jpg', 'Ugar Sugar Works Ltd', '2.5 MVA, 11/0.433 kV', 'Projects'),
    gp('ugar-sugar2.jpg', 'Ugar Sugar Works Ltd', '2.5 MVA, 11/0.433 kV', 'Projects'),
    gp('ugar-sugar3.jpg', 'Ugar Sugar Works Ltd', '2.5 MVA, 11/0.433 kV', 'Projects'),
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

// ------------------------------------------------------------------ Events (events.php)
export const eventsPage = {
  intro: 'Exhibitions, celebrations and milestones from life at KPRS.',
  events: [
    {
      year: '2022',
      title: 'Himalayan Hydro Expo 2022',
      tag: 'International Exhibition',
      text: 'KPRS participated in the Himalayan Hydro Expo 2022 international exhibition, showcasing our transformers for hydro power projects.',
      images: ['expo1.jpg', 'expo2.jpg', 'expo3.jpg'].map((f) => kp(`gallery/${f}`)),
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
    { icon: 'bi-graph-up-arrow', title: 'A growing company', text: 'Around 20% growth a year and new capacity for 132 kV power transformers.' },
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
  positions: ['Design & Engineering', 'Production & Assembly', 'Testing & Quality', 'Service & Maintenance', 'Sales & Marketing', 'Accounts & Administration', 'Other'],
};
