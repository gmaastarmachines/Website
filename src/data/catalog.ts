export type ProductCategorySlug =
  | 'dynamic-balancing-machines'
  | 'vertical-balancing-machines'
  | 'special-purpose-balancing-machines'
  | 'touchscreen-encoder-control-panels';

export interface ProductCategory {
  id: ProductCategorySlug;
  index: string;
  name: string;
  shortName: string;
  summary: string;
  verifiedScope: string[];
  schematicType: 'dynamic' | 'vertical' | 'special' | 'panel';
  images?: MediaAsset[];
}

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface VideoAsset {
  id: string;
  src: string;
  poster?: string;
  title: string;
  duration?: string;
}

export interface SpecRow {
  parameter: string;
  value: string;
}

export interface ProductModel {
  id: string;
  categoryId: ProductCategorySlug;
  name: string;
  description: string;
  photos: MediaAsset[];
  videos: VideoAsset[];
  specifications: SpecRow[];
  features: string[];
  applications: string[];
}

export interface ControlPanelVariant {
  id: string;
  index: string;
  name: string;
  scope: string;
  sourceNote: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'dynamic-balancing-machines',
    index: '01',
    name: 'Dynamic Balancing Machines',
    shortName: 'Dynamic Balancing',
    summary:
      'Industrial dynamic balancing machines engineered and manufactured by Gmaastar Instruments – Machine Controls.',
    verifiedScope: [
      'Manufactured in-house at Rajkot, Gujarat',
      'Compatible with Gmaastar balancing machine control panels',
      'Additional machine models and technical specifications will be added here upon release',
    ],
    schematicType: 'dynamic',
    images: [
      {
        id: 'dynamic-balancing-machine-01',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.13.19_AM_179fa048.jpeg',
        alt: 'Gmaastar Instruments Dynamic Balancing Machine',
      },
    ],
  },
  {
    id: 'vertical-balancing-machines',
    index: '02',
    name: 'Vertical Balancing Machines',
    shortName: 'Vertical Balancing',
    summary:
      'Industrial vertical balancing machines manufactured for industrial balancing requirements.',
    verifiedScope: [
      'Manufactured by Gmaastar Instruments – Machine Controls',
      'Compatible with Gmaastar encoder-based control systems',
      'Additional demonstration videos and technical specifications will be added here upon release',
    ],
    schematicType: 'vertical',
    images: [
      {
        id: 'vertical-balancing-machine-01',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.26.29_AM_c005a965.jpeg',
        alt: 'Gmaastar Instruments Vertical Balancing Machine',
      },
    ],
  },
  {
    id: 'special-purpose-balancing-machines',
    index: '03',
    name: 'Special-Purpose Balancing Machines',
    shortName: 'Special-Purpose',
    summary:
      'Special-purpose balancing machines manufactured to address dedicated industrial balancing requirements.',
    verifiedScope: [
      'Built by Gmaastar Instruments – Machine Controls',
      'Supported by Gmaastar machine control panel architecture',
      'Additional project models and technical details will be populated as supplied',
    ],
    schematicType: 'special',
    images: [
      {
        id: 'special-purpose-balancing-machine-01',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.25.05_AM_b79cef1b.jpeg',
        alt: 'Gmaastar Instruments Special-Purpose Balancing Machine',
      },
    ],
  },
  {
    id: 'touchscreen-encoder-control-panels',
    index: '04',
    name: 'Touchscreen Encoder Technology Control Panels',
    shortName: 'Control Panels',
    summary:
      'Fully touchscreen encoder technology control panels, computerised control panels, micro control panels with encoder, and digital control panels for all types of balancing machines.',
    verifiedScope: [
      'Fully Touchscreen Encoder Technology Control Panels for all types of balancing machines',
      'Computerised Control Panel for Balancing Machines',
      'Micro Control Panel for All Types of Balancing Machines with Encoder',
      'Digital Control Panel for Balancing Machines',
    ],
    schematicType: 'panel',
    images: [
      {
        id: 'touchscreen-encoder-control-panel-01',
        src: '/assets/aistudio/1a18c216-5a83-44f0-a188-f4cb78d6a565_78eb4ab7.jpg',
        alt: 'Gmaastar Instruments Touchscreen Encoder Technology Control Panel',
      },
    ],
  },
];

export const CONTROL_PANEL_VARIANTS: ControlPanelVariant[] = [
  {
    id: 'touchscreen-encoder',
    index: '01',
    name: 'Fully Touchscreen Encoder Technology Control Panels',
    scope: 'For all types of balancing machines',
    sourceNote: 'Primary control panel platform',
  },
  {
    id: 'computerised-control-panel',
    index: '02',
    name: 'Computerised Control Panel',
    scope: 'For balancing machines',
    sourceNote: 'Official manufacturing line',
  },
  {
    id: 'micro-control-panel-encoder',
    index: '03',
    name: 'Micro Control Panel with Encoder',
    scope: 'For all types of balancing machines',
    sourceNote: 'Official manufacturing line',
  },
  {
    id: 'digital-control-panel',
    index: '04',
    name: 'Digital Control Panel',
    scope: 'For balancing machines',
    sourceNote: 'Official manufacturing line',
  },
];

/**
 * Populate this array only with verified individual machine models,
 * photographs, demonstration videos, technical specifications, features,
 * and applications supplied by Gmaastar Instruments – Machine Controls.
 */
export const PRODUCTS: ProductModel[] = [];
