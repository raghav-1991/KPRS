// Home page "Projects map": where KPRS transformers work. Sources on this site:
//  - projects: the featured projects on the Gallery page (galleryPage.projects)
//  - utility clients: the Karnataka electricity supply companies among the client logos
// lat / lon place the dot on the map. Overseas project dots sit in the country (no exact site),
// so their rows show the rating instead of coordinates.

export const projectRegions = [
  {
    region: 'India',
    sites: [
      { name: 'Bengaluru', lat: 12.82, lon: 77.69, kind: 'hq', tag: 'HQ', role: 'Head office & factory', coords: true },
      { name: 'Ugar, Belagavi', lat: 16.65, lon: 74.82, kind: 'project', role: 'Ugar Sugar Works · 2.5 MVA', coords: true },
      { name: 'Mangaluru', lat: 12.87, lon: 74.84, kind: 'client', role: 'MESCOM · utility client', coords: true },
      { name: 'Mysuru', lat: 12.3, lon: 76.64, kind: 'client', role: 'CESC · utility client', coords: true },
      { name: 'Hubballi', lat: 15.36, lon: 75.12, kind: 'client', role: 'HESCOM · utility client', coords: true },
      { name: 'Kalaburagi', lat: 17.33, lon: 76.83, kind: 'client', role: 'GESCOM · utility client', coords: true },
    ],
  },
  {
    region: 'South Asia',
    sites: [{ name: 'Nepal', lat: 28.2, lon: 84.5, kind: 'project', role: 'Super Chepe hydropower', spec: '12.75 MVA · 33 kV' }],
  },
  {
    region: 'Africa',
    sites: [{ name: 'Somaliland', lat: 9.56, lon: 44.06, kind: 'project', role: 'SomPower Bocado', spec: '6.3 MVA · 33 kV' }],
  },
];
