// Header menu. `children` → dropdown, nested `children` → sub-dropdown.
// Items without `to` are labels only (pages not built yet) and do not navigate.
const navigation = [
  { label: 'Home', to: '/' },
  {
    label: 'Company',
    children: [{ label: 'About us' }, { label: 'Infrastructure & Facility' }, { label: 'Certificate' }],
  },
  {
    label: 'Products',
    children: [
      { label: 'Power Transformer', to: '/power-transformer' },
      { label: 'Furnace Duty Transformer' },
      { label: 'Dry Type Transformer' },
      { label: 'Distribution Transformer' },
      { label: 'Standard and Guidelines' },
    ],
  },
  { label: 'Process', to: '/process' },
  { label: 'Services', to: '/services' },
  { label: 'Clients' },
  {
    label: 'Gallery',
    children: [{ label: 'Product Gallery' }, { label: 'Events' }],
  },
  {
    label: 'Contact us',
    to: '/contact',
    children: [{ label: 'Careers' }],
  },
];

export const footerLinks = [{ label: 'About us' }, { label: 'Products', to: '/power-transformer' }, { label: 'Contact us', to: '/contact' }];

export default navigation;
