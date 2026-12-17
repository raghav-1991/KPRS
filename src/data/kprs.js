// KPRS home page content (text and images taken from https://kprs.in/).

import logo from '@/assets/images/kprs/logo-300.webp'; // 300px – shown at ~164px in the header
import aboutImg from '@/assets/images/kprs/about.jpg';
import productPower from '@/assets/images/kprs/product-power.webp';
import productFurnace from '@/assets/images/kprs/product-furnace.webp';
import productDry from '@/assets/images/kprs/product-dry.webp';
import productDistribution from '@/assets/images/kprs/product-distribution.webp';
import productStandards from '@/assets/images/kprs/product-standards.webp';
import productPowerSm from '@/assets/images/kprs/product-power-600.webp';
import productFurnaceSm from '@/assets/images/kprs/product-furnace-600.webp';
import productDrySm from '@/assets/images/kprs/product-dry-600.webp';
import productDistributionSm from '@/assets/images/kprs/product-distribution-600.webp';
import productStandardsSm from '@/assets/images/kprs/product-standards-600.webp';
import processCoreAssembly from '@/assets/images/kprs/process-core-assembly.webp';
import processWinding from '@/assets/images/kprs/process-winding.webp';
import processCoreCoil from '@/assets/images/kprs/process-core-coil.webp';
import processDrying from '@/assets/images/kprs/process-drying.webp';
import processFinalAssembly from '@/assets/images/kprs/process-final-assembly.webp';
import processTesting from '@/assets/images/kprs/process-testing.webp';
import processPainting from '@/assets/images/kprs/process-painting.webp';
import processDispatch from '@/assets/images/kprs/process-dispatch.webp'; // finished power transformer on the KPRS shop floor
import serviceMaintenance from '@/assets/images/kprs/service-maintenance.webp';
import serviceRepairs from '@/assets/images/kprs/service-repairs.webp';
import serviceAmc from '@/assets/images/kprs/service-amc.webp';
// Service photos (site photos supplied in Dec 2026):
//  - image: 1080×720 – the whole portrait photo centred on a blurred background (Services page)
//  - photo: the full 720×1280 photo, cropped by the card (home page accordion, background-size: cover)
import serviceMaintenancePhoto from '@/assets/images/kprs/service-maintenance-full.webp';
import serviceRepairsPhoto from '@/assets/images/kprs/service-repairs-full.webp';
import serviceAmcPhoto from '@/assets/images/kprs/service-amc-full.webp';
import welcomeHall from '@/assets/images/kprs/welcome-hall.webp'; // 1200×780, 186 KB (WebP q78, from a 1555×1011 photo)
export { logo };

export const company = {
  name: 'Kiran Power Rectification Services Pvt. Limited',
  shortName: 'KPRS',
  tagline: 'Engineering Reliable Power Solutions. Building Trust Since 1992.',
  // Content from the KPRS company profile (KPRS INTRO - 2.pdf)
  about:
    'Kiran Power Rectification Services Pvt. Limited is a transformer manufacturing company committed to delivering quality-driven, customised transformer solutions for industrial and infrastructure applications – from 63 kVA to 50 MVA and up to 220 kV class.',
  address: 'Plot No. 110, 4th Phase, Bommasandra Industrial Area, Bommasandra–Jigani Link Road, Bengaluru, Karnataka, India.',
  email: 'sales@kprsindia.com',
  // Footer contact groups
  contacts: [
    {
      label: 'Sales',
      email: 'sales@kprsindia.com',
      phones: [
        { label: '9901599774', href: 'tel:+919901599774' },
        { label: '9741158600', href: 'tel:+919741158600' },
      ],
    },
    {
      label: 'Service',
      email: 'service@kprsindia.com',
      phones: [
        { label: '9741158600', href: 'tel:+919741158600' },
        { label: '9741158601', href: 'tel:+919741158601' },
      ],
    },
  ],
  socials: [
    { label: 'Facebook', icon: 'bi-facebook', href: 'https://www.facebook.com/Kiran-Power-Rectification-Service-2024555500960560/' },
    { label: 'Twitter', icon: 'bi-twitter-x', href: 'https://twitter.com/Kprstrans' },
    { label: 'LinkedIn', icon: 'bi-linkedin', href: 'https://www.linkedin.com/in/kprs-transformers-b3b280174/' },
    { label: 'Instagram', icon: 'bi-instagram', href: 'https://www.instagram.com/kprstrans/' },
  ],
  // WhatsApp chat link, as on kprs.in (+91 99015 99774); used by the side social widget
  whatsapp: { label: 'WhatsApp', icon: 'bi-whatsapp', href: 'https://wa.me/919901599774', number: '+91 99015 99774' },
  copyright: `© ${new Date().getFullYear()} KPRS, All Rights Reserved`,
};

export const welcome = {
  eyebrow: 'Welcome to',
  title: 'Transformer Manufacturing House',
  image: aboutImg, // demo-2
  // Home page photo: overhead view of the production hall (1200×780), shown whole at its own
  // shape (displayed at most ~592 px wide, so 1200 px stays sharp on high-DPI screens).
  homeImage: welcomeHall,
  homeImageSize: [1200, 780],
  homeImageRatio: '1200 / 780',
  homeImageAlt: 'Overhead view of the KPRS transformer production hall with its gantry crane, Bengaluru',
  paragraphs: [
    'Established in 1992, Kiran Power Rectification Services Pvt. Limited is an experienced transformer manufacturing company. Under the guidance of our directors, Sri R. Rama Rao and Sri R. Sujatha, we have grown through our commitment to quality, customer satisfaction and continuous improvement.',
    'We specialise in Distribution and Power Transformers from 63 kVA to 50 MVA and up to 220 kV class, serving customers across India and international markets.',
  ],
  highlights: ['BIS Licensed', 'ISO Certified', 'MSME & SSI Registered', 'Star Rated Transformers'],
  stats: [
    { value: 1992, label: 'Established', start: 1950 },
    { value: 34, suffix: '+', label: 'Years Experience' },
    { value: 98, suffix: '%', label: 'Happy Clients' },
    { value: 100, suffix: '%', label: 'Quality Services' },
  ],
  // Home page metrics (demo-2 keeps `stats` above)
  homeStats: [
    { value: 63, suffix: ' kVA', label: 'Starting Capacity' },
    { prefix: 'Up to', value: 220, suffix: ' kV', label: 'Voltage Class' },
    { value: 6, suffix: '', label: 'Product Ranges' },
    { value: 36, suffix: '+', label: 'Trusted Clients' },
  ],
};

export const products = [
  {
    title: 'Power Transformer',
    href: '/power-transformer',
    tags: [{ label: 'Up to 220 kV', variant: 'feature' }, { label: 'Up to 50 MVA', variant: 'improvement' }],
    text: 'Engineered for high-capacity power applications and electrical infrastructure.',
    image: productPower,
    imageSm: productPowerSm,
  },
  {
    title: 'Furnace Duty Transformer',
    href: '/furnace-duty-transformer',
    tags: [{ label: 'High Current', variant: 'improvement' }, { label: 'Custom Spec', variant: 'design' }],
    text: 'Used in the furnace application for developing high currents to melt.',
    image: productFurnace,
    imageSm: productFurnaceSm,
  },
  {
    title: 'Dry Type Transformer',
    href: '/dry-type-transformer',
    tags: [{ label: 'Industries', variant: 'feature' }, { label: 'Consumers', variant: 'docs' }],
    text: 'Distribution transformers supply power to industries and consumers.',
    image: productDry,
    imageSm: productDrySm,
  },
  {
    title: 'Distribution Transformer',
    href: '/distribution-transformer',
    tags: [{ label: 'From 63 kVA', variant: 'done' }, { label: 'BEE Star Rated', variant: 'feature' }],
    text: 'Efficient power distribution for industrial, commercial and infrastructure use.',
    image: productDistribution,
    imageSm: productDistributionSm,
  },
  {
    // Text from https://kprs.in/guidelines.php
    title: 'Standard and Guidelines',
    href: '/standards-and-guidelines',
    tags: [{ label: 'Energy Efficient', variant: 'done' }, { label: 'Guidelines', variant: 'docs' }],
    text: 'Energy efficient transformers to levels recommended by BEE, as per IS 1180/2014 and IS 2026 for power transformers.',
    standards: ['BEE', 'IS 1180', 'IS 2026'],
    image: productStandards,
    imageSm: productStandardsSm,
  },
];

export const processSteps = [
  {
    title: 'Core Assembly',
    text: 'This is the main assembly frame. The assembly consists of the core, clamping structure, feet, and the supporting structure for the framework to support tap and line terminals.',
    image: processCoreAssembly,
  },
  {
    title: 'Winding',
    text: 'The main components in a transformer are the primary and secondary windings. The windings are manufactured from electrical grade high conductivity copper and aluminum materials.',
    image: processWinding,
  },
  {
    title: 'Core Coil Assembly',
    text: 'The core coil assembly (CCA) is the winding assembly on the core. This is a vital part of the transformer also known as the active part.',
    image: processCoreCoil,
  },
  {
    title: 'Drying',
    text: 'This is a very important process in the manufacturing of transformer. The transformer undergoes drying process at various stages depending on the rating and voltage class.',
    image: processDrying,
  },
  {
    title: 'Final Assembly',
    text: 'The CCA is inserted into the tank assembly. All clearances inside are checked. The CCA should stand freely inside the tank.',
    image: processFinalAssembly,
  },
  {
    title: 'Testing & Inspection',
    text: 'All transformers manufactured are subjected to 100% routine testing as per IS 2026 and IS 1180. Test reports and certificates for each KPRS transformer are made available to the customers.',
    image: processTesting,
  },
  {
    title: 'Painting',
    text: 'Every tank is cleaned and primer coated, then finished in shade 631 admiralty gray as per IS 5 – or the colour named in the purchase order – to protect it from corrosion and weather.',
    image: processPainting,
  },
  {
    title: 'Dispatch',
    text: 'After a final check of fittings, bushings and nameplate details, the transformer is packed and dispatched to the customer destination as per agreed terms, with its test reports and certificates.',
    image: processDispatch,
  },
];

// From https://kprs.in/services.php
export const services = [
  {
    icon: 'bi-tools',
    title: 'Maintenance Services',
    short: 'Maintenance', // label on the collapsed home page card
    tags: [{ label: 'Oil Filtration', variant: 'feature' }, { label: 'On-site', variant: 'docs' }],
    text: 'KPRS provides services to its customers by maintenance of the transformers to ensure continuous and uninterrupted power supply as a part of services. KPRS undertakes periodical oil filtration, attending to minor defects at site, and annual maintenance contract.',
    image: serviceMaintenance,
    photo: serviceMaintenancePhoto,
    photoPosition: 'center bottom', // where the card's crop of the photo sits (CSS background-position)
    // home page ID card (lanyard): role line, 2-line summary (front), three "pillars", service number, coverage
    card: { role: 'Maintenance Services', summary: 'Periodic oil filtration and on-site fixes for uninterrupted power.', pillars: ['Inspect', 'Filter', 'Maintain'], code: 'KPRS-SV-01', coverage: 'On-site' },
  },
  {
    icon: 'bi-wrench-adjustable-circle',
    title: 'Repairs',
    short: 'Repairs',
    tags: [{ label: 'Any Make', variant: 'improvement' }, { label: 'OLTC Conversion', variant: 'design' }],
    text: 'KPRS also undertakes repair of transformers of any manufacturer to assist customers of the repair concern. KPRS also undertakes modification of transformer from tap switch to OLTC and vice versa as per the requirement of customers.',
    image: serviceRepairs,
    photo: serviceRepairsPhoto,
    photoPosition: 'center bottom',
    // the ID card shows the whole photo (image: centred on a blurred copy, like "contain")
    card: { photo: serviceRepairs, photoPosition: 'center', role: 'Repairs · OLTC Conversion', summary: 'Repairs for transformers of any make, plus OLTC conversions.', pillars: ['Diagnose', 'Repair', 'Upgrade'], code: 'KPRS-SV-02', coverage: 'Any make' },
  },
  {
    icon: 'bi-calendar2-check',
    title: 'AMC (Annual Maintenance Contract)',
    short: 'AMC',
    tags: [{ label: 'Annual Contract', variant: 'done' }, { label: 'SME Support', variant: 'feature' }],
    text: 'KPRS maintains a regular Service & Maintenance Department, specifically for Small and Medium enterprises. We provide services on a time bound manner with short notices on case to case basis to ensure the equipment is put back to use with low bound time maintenance.',
    image: serviceAmc,
    photo: serviceAmcPhoto,
    photoPosition: 'center',
    card: { role: 'Annual Maintenance Contract', summary: 'Time-bound annual maintenance for small and medium enterprises.', pillars: ['Plan', 'Service', 'Support'], code: 'KPRS-SV-03', coverage: 'Annual contract' },
  },
];

// Client logos c1 … c36 (same order as the KPRS home page)
const clientModules = import.meta.glob('@/assets/images/kprs/clients/*.webp', { eager: true, import: 'default' });
const clientNumber = (path) => Number(path.match(/c(\d+)\.\w+$/)?.[1] ?? 0);
export const clients = Object.entries(clientModules)
  .sort(([a], [b]) => clientNumber(a) - clientNumber(b))
  .map(([path, src]) => ({ src, alt: `KPRS client ${clientNumber(path)}` }));

// DRAFT testimonials written for layout/tone (kprs.in has none). They are not real customer quotes:
// before the site goes live, replace them with genuine feedback (or get each one approved by the client).
export const testimonials = [
  {
    quote:
      'We have been sourcing distribution transformers from KPRS for our residential projects. Every unit arrives with complete routine test reports, installation is smooth, and the star rated designs have noticeably reduced our losses.',
    name: 'Electrical Head',
    role: 'Residential Real Estate Developer, Bengaluru',
    tags: [{ text: 'Featured', type: 'featured' }, { text: 'Distribution Transformers' }],
    stats: [{ icon: 'bi-geo-alt', text: 'Bengaluru' }, { icon: 'bi-buildings', text: 'Real Estate' }],
  },
  {
    quote:
      'KPRS designed a furnace duty transformer exactly to our specification. Commissioning was trouble-free and it has handled our high-current melting cycles reliably ever since.',
    name: 'Plant Maintenance Manager',
    role: 'Steel & Foundry Unit, Karnataka',
    tags: [{ text: 'Furnace Duty' }, { text: 'Custom Spec' }],
    stats: [{ icon: 'bi-geo-alt', text: 'Karnataka' }, { icon: 'bi-fire', text: 'Steel & Foundry' }],
  },
  {
    quote:
      'When an old transformer from another manufacturer failed, KPRS repaired it and converted it from tap switch to OLTC. Their team responded quickly and kept our downtime to a minimum.',
    name: 'Utility Manager',
    role: 'Manufacturing Plant, Hosur',
    tags: [{ text: 'Repairs' }, { text: 'OLTC Conversion' }],
    stats: [{ icon: 'bi-geo-alt', text: 'Hosur' }, { icon: 'bi-gear', text: 'Manufacturing' }],
  },
  {
    quote:
      'Their AMC has taken the worry out of transformer maintenance – periodic oil filtration, timely site visits and quick attention to minor defects. A very professional service team.',
    name: 'Facilities Manager',
    role: 'Multi-Speciality Hospital, Bengaluru',
    tags: [{ text: 'AMC', type: 'featured' }, { text: 'Oil Filtration' }],
    stats: [{ icon: 'bi-geo-alt', text: 'Bengaluru' }, { icon: 'bi-hospital', text: 'Healthcare' }],
  },
  {
    quote:
      'From design approval to dispatch, KPRS kept us informed at every stage. The power transformer was delivered on schedule and passed all acceptance tests at site.',
    name: 'Project Engineer',
    role: 'EPC Contractor, South India',
    tags: [{ text: 'Power Transformers' }],
    stats: [{ icon: 'bi-geo-alt', text: 'South India' }, { icon: 'bi-diagram-3', text: 'EPC' }],
  },
];

// Footer link lists
export const footerQuickLinks = [
  { label: 'Process', to: '/process' },
  { label: 'Products', to: '/power-transformer' },
  { label: 'Services', to: '/services' },
  { label: 'Infrastructure & Facility', to: '/infrastructure' },
  { label: 'Contact Us', to: '/contact' },
];
// bottom bar of the footer
export const footerLegalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
];
export const footerProducts = [
  { label: 'Power Transformer', to: '/power-transformer' },
  { label: 'Furnace Duty Transformer', to: '/furnace-duty-transformer' },
  { label: 'Dry Type Transformer', to: '/dry-type-transformer' },
  { label: 'Distribution Transformer', to: '/distribution-transformer' },
  { label: 'Standard and Guidelines', to: '/standards-and-guidelines' },
];
