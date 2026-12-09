export interface PhoneContact {
  label: string;
  display: string;
  href: string;
}

export interface SocialProfile {
  id: 'instagram' | 'facebook' | 'youtube';
  name: string;
  handle: string | null;
  url: string | null;
}

export interface CompanyProfile {
  name: string;
  shortName: string;
  division: string;
  contactPerson: {
    name: string;
    role: string;
  };
  officialAddress: {
    full: string;
    lines: string[];
    city: string;
    state: string;
    postalCode: string;
    country: string;
    mapsSearchQuery: string;
    mapsFallbackQuery: string;
  };
  googleMapsUrl: string;
  phones: PhoneContact[];
  email: string | null;
  whatsappNumber: string | null;
  websiteUrl: string | null;
  socialProfiles: SocialProfile[];
}

export const COMPANY_PROFILE: CompanyProfile = {
  name: 'Gmaastar Instruments – Machine Controls',
  shortName: 'Gmaastar Instruments',
  division: 'Machine Controls',
  contactPerson: {
    name: 'Jeyakumar',
    role: 'Chief Executive',
  },
  officialAddress: {
    full: 'Gmaastar Instruments machines controls, Plot No. 1, Phase 2, R.K. Industrial Park, Rampara Beti Road, Near Hirasar Airport, Rajkot – 360023, Gujarat, India.',
    lines: [
      'Gmaastar Instruments machines controls',
      'Plot No. 1, Phase 2, R.K. Industrial Park',
      'Rampara Beti Road, Near Hirasar Airport',
      'Rajkot – 360023, Gujarat, India',
    ],
    city: 'Rajkot',
    state: 'Gujarat',
    postalCode: '360023',
    country: 'India',
    mapsSearchQuery:
      'Gmaastar Instruments machines controls, Plot No. 1, Phase 2, R.K. Industrial Park, Rampara Beti Road, Rajkot, Gujarat, India',
    mapsFallbackQuery: 'R.K. Industrial Park, Rampara Beti Road, Rajkot, Gujarat, India',
  },
  googleMapsUrl: 'https://maps.app.goo.gl/ED4bTsGMYcvVZnsQ7',
  phones: [
    {
      label: 'Primary Mobile',
      display: '+91 99090 02578',
      href: 'tel:+919909002578',
    },
    {
      label: 'Secondary Mobile',
      display: '+91 99253 84153',
      href: 'tel:+919925384153',
    },
  ],
  email: 'gmaastarmachies@gmail.com',
  whatsappNumber: null,
  websiteUrl: null,
  socialProfiles: [
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@gmaastar',
      url: 'https://www.instagram.com/gmaastar/',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      handle: null,
      url: null,
    },
    {
      id: 'youtube',
      name: 'YouTube',
      handle: null,
      url: null,
    },
  ],
};
