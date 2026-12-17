// Service detail pages (/services/<slug>): Maintenance Services, Repairs and AMC.
// Built on the service descriptions from https://kprs.in/services.php (data/kprs.js `services`), expanded
// with the scope of work for each service.
import { services } from '@/data/kprs';

const [maintenance, repairs, amc] = services;

export const servicePages = [
  {
    slug: 'maintenance',
    service: maintenance,
    photoPos: 'center 72%', // focus of the portrait photo (CSS object-position)
    title: 'Maintenance Services',
    highlight: ['Services'],
    intro: [
      maintenance.text,
      'Regular maintenance keeps a transformer healthy for decades. It catches moisture, oil ageing, loose connections and leaks before they turn into a breakdown – and our service team does the work at your site, planned around your shutdown schedule.',
    ],
    includedTitle: 'What maintenance covers',
    included: [
      { icon: 'bi-droplet-half', title: 'Periodical oil filtration', text: 'Moisture, sludge and dissolved gases are removed from the oil to restore its insulating strength.' },
      { icon: 'bi-eyedropper', title: 'Oil testing', text: 'Oil samples are checked for breakdown voltage and moisture, so filtration is done when it is needed.' },
      { icon: 'bi-speedometer2', title: 'Insulation checks', text: 'Insulation resistance of the windings is measured and recorded to follow the condition of the unit.' },
      { icon: 'bi-wrench', title: 'Minor defects at site', text: 'Gasket leaks, loose connections, bushing cleaning and breather silica gel are attended to on the spot.' },
      { icon: 'bi-sliders', title: 'Fittings and protection', text: 'Buchholz relay, temperature indicators, oil level gauge, conservator and breather are checked for correct operation.' },
      { icon: 'bi-clipboard-check', title: 'Service report', text: 'Every visit ends with a report of the readings taken, the work done and our recommendations.' },
    ],
    steps: [
      { icon: 'bi-calendar-event', title: 'Plan the visit', text: 'We fix the date with you, around your shutdown window.' },
      { icon: 'bi-search', title: 'Inspect and test', text: 'Visual inspection, oil sampling and electrical checks.' },
      { icon: 'bi-funnel', title: 'Filter and rectify', text: 'Oil filtration and minor repairs carried out at site.' },
      { icon: 'bi-file-earmark-text', title: 'Report', text: 'Readings, work done and next steps, on record.' },
    ],
    facts: [
      { label: 'Where', value: 'At your site' },
      { label: 'Covers', value: 'Oil filtration, testing and minor repairs' },
      { label: 'Transformers', value: 'Distribution and power transformers' },
      { label: 'Engagement', value: 'Single visit or under an annual contract (AMC)' },
    ],
  },
  {
    slug: 'repairs',
    service: repairs,
    photoPos: 'center 62%',
    title: 'Transformer Repairs',
    highlight: ['Repairs'],
    intro: [
      repairs.text,
      'From a failed winding to a leaking tank, we bring the unit back to service in our Bengaluru factory – with the same people, processes and testing that go into our new transformers.',
    ],
    includedTitle: 'What we repair',
    included: [
      { icon: 'bi-buildings', title: 'Any make', text: 'Transformers of any manufacturer are taken in for repair, not only KPRS units.' },
      { icon: 'bi-bullseye', title: 'Windings', text: 'Damaged coils are rewound with new conductor and insulation to the original rating.' },
      { icon: 'bi-grid-3x3', title: 'Core and active part', text: 'The active part is overhauled, dried in the oven and re-clamped before it goes back into the tank.' },
      { icon: 'bi-box-seam', title: 'Tank, gaskets and fittings', text: 'Leaks are sealed, gaskets replaced and accessories repaired or replaced.' },
      { icon: 'bi-arrow-left-right', title: 'Tap switch to OLTC', text: 'Modification from off-circuit tap switch to OLTC – and vice versa – as the customer requires.' },
      { icon: 'bi-clipboard2-pulse', title: 'Tested before dispatch', text: 'Every repaired unit is tested before it leaves the factory, so it returns ready for service.' },
    ],
    steps: [
      { icon: 'bi-search', title: 'Assess', text: 'We inspect the unit and find the cause of the fault.' },
      { icon: 'bi-file-earmark-text', title: 'Quote', text: 'Scope of work and estimate, for your approval.' },
      { icon: 'bi-tools', title: 'Repair', text: 'Repair or modification in our Bengaluru factory.' },
      { icon: 'bi-truck', title: 'Test and return', text: 'Tested and dispatched back to your site.' },
    ],
    facts: [
      { label: 'Makes', value: 'Transformers of any manufacturer' },
      { label: 'Modification', value: 'Tap switch to OLTC, and vice versa' },
      { label: 'Where', value: 'KPRS factory, Bengaluru' },
      { label: 'After repair', value: 'Tested before dispatch' },
    ],
  },
  {
    slug: 'amc',
    service: amc,
    photoPos: 'center 40%',
    title: 'AMC (Annual Maintenance Contract)',
    highlight: ['(Annual', 'Maintenance', 'Contract)'],
    intro: [
      amc.text,
      'An AMC replaces one-off call-outs with a plan: our team visits at agreed intervals, keeps a record for every transformer and responds at short notice when something needs attention.',
    ],
    includedTitle: 'What the contract includes',
    included: [
      { icon: 'bi-calendar2-check', title: 'Planned preventive visits', text: 'Inspections at agreed intervals through the year, scheduled around your operations.' },
      { icon: 'bi-droplet-half', title: 'Oil filtration and testing', text: 'Periodical oil testing and filtration to keep the insulation in good condition.' },
      { icon: 'bi-lightning-charge', title: 'Short-notice support', text: 'Time-bound service at short notice, on a case-to-case basis, when a fault comes up.' },
      { icon: 'bi-wrench', title: 'Minor repairs at site', text: 'Small defects found during visits are put right on the spot.' },
      { icon: 'bi-journal-text', title: 'Maintenance records', text: 'A service history for each transformer, with readings and work done at every visit.' },
      { icon: 'bi-people', title: 'Dedicated department', text: 'A regular Service & Maintenance Department, set up specifically for small and medium enterprises.' },
    ],
    steps: [
      { icon: 'bi-geo-alt', title: 'Site survey', text: 'We list your transformers and their condition.' },
      { icon: 'bi-pen', title: 'Contract', text: 'Scope and visit schedule agreed for the year.' },
      { icon: 'bi-arrow-repeat', title: 'Scheduled service', text: 'Visits, testing and repairs as planned.' },
      { icon: 'bi-graph-up', title: 'Review', text: 'Yearly review of the records and renewal.' },
    ],
    facts: [
      { label: 'For', value: 'Small and medium enterprises' },
      { label: 'Term', value: 'Annual contract' },
      { label: 'Response', value: 'Short notice, case-to-case basis' },
      { label: 'Covers', value: 'Preventive visits, oil filtration and minor repairs' },
    ],
  },
];

export const servicePath = (slug) => `/services/${slug}`;
