export interface IndustryPartner {
  id: string;
  name: string;
  location: string;
  mapsUrl: string;
}

export const INDUSTRY_PARTNERS: IndustryPartner[] = [
  {
    id: 'pelican-rotoflex',
    name: 'Pelican Rotoflex Pvt. Ltd.',
    location: 'Rajkot, Gujarat',
    mapsUrl: 'https://maps.app.goo.gl/mNg4rBMvy7FQ5JBn6',
  },
  {
    id: 'gayatri-rub-tech',
    name: 'Gayatri Rub Tech',
    location: 'Ahmedabad, Gujarat',
    mapsUrl: 'https://maps.app.goo.gl/tizfvP8235e9R4Uc9',
  },
  {
    id: 'jaydeep-machinery',
    name: 'Jaydeep Machinery Pvt. Ltd.',
    location: 'Junagadh, Gujarat',
    mapsUrl: 'https://maps.app.goo.gl/GzQUt4rSvWq5sZEb8',
  },
];
