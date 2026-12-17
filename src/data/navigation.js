// Header menu. `children` → dropdown, nested `children` → sub-dropdown.
const navigation = [
  { label: 'Home', to: '/' },
  {
    label: 'Company',
    children: [{ label: 'About us', to: '/about-us' }, { label: 'Infrastructure & Facility', to: '/infrastructure' }, { label: 'Certificate', to: '/certificates' }],
  },
  {
    label: 'Products',
    children: [
      { label: 'Power Transformer', to: '/power-transformer' },
      { label: 'Furnace Duty Transformer', to: '/furnace-duty-transformer' },
      { label: 'Dry Type Transformer', to: '/dry-type-transformer' },
      { label: 'Distribution Transformer', to: '/distribution-transformer' },
      { label: 'Standard and Guidelines', to: '/standards-and-guidelines' },
    ],
  },
  { label: 'Process', to: '/process' },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'Maintenance Services', to: '/services/maintenance' },
      { label: 'Repairs', to: '/services/repairs' },
      { label: 'AMC (Annual Maintenance Contract)', to: '/services/amc' },
    ],
  },
  { label: 'Clients', to: '/clients' },
  {
    label: 'Gallery',
    children: [{ label: 'Product Gallery', to: '/gallery' }, { label: 'Events', to: '/events' }],
  },
  { label: 'Projects', to: '/projects' },
  {
    label: 'Contact us',
    to: '/contact',
    children: [{ label: 'Careers', to: '/careers' }],
  },
];

export const footerLinks = [{ label: 'About us', to: '/about-us' }, { label: 'Products', to: '/power-transformer' }, { label: 'Contact us', to: '/contact' }];

export default navigation;
