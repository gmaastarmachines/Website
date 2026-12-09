export type WhyChooseIconKey =
  | 'engineering'
  | 'technology'
  | 'applications'
  | 'vision'
  | 'capabilities'
  | 'requirements';

export type WhyChooseCardShape = 'cut-top' | 'cut-bottom';

export interface WhyChooseFeature {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: WhyChooseIconKey;
}

export const WHY_CHOOSE_SECTION_COPY = {
  eyebrow: 'WHY GMAASTAR',
  heading: 'Why Choose Gmaastar?',
  subtitle: 'Engineering, technology and industrial solutions for balancing applications.',
} as const;

/**
 * Six text-focused cards strictly sourced from confirmed Gmaastar Instruments – Machine Controls information.
 * No unverified metrics, years, awards, certifications, specifications, or marketing claims are included.
 */
export const WHY_CHOOSE_FEATURES: WhyChooseFeature[] = [
  {
    id: 'engineering-manufacturing-approach',
    index: '01',
    title: 'Engineering & Manufacturing Approach',
    description:
      'Integrating industrial balancing machine manufacturing and dedicated machine control panel production under one roof at our Rajkot, Gujarat facility.',
    icon: 'engineering',
  },
  {
    id: 'technology-innovation',
    index: '02',
    title: 'Technology & Innovation',
    description:
      'Touchscreen and encoder technology built into balancing machine control panels, alongside computerised, micro-encoder, and digital control systems.',
    icon: 'technology',
  },
  {
    id: 'industrial-applications',
    index: '03',
    title: 'Industrial Applications',
    description:
      'Dynamic, vertical, and special-purpose balancing machines engineered for industrial balancing applications across different machine requirements.',
    icon: 'applications',
  },
  {
    id: 'company-vision-mission',
    index: '04',
    title: 'Company Vision & Mission',
    description:
      'Focused on manufacturing industrial balancing machines alongside dedicated mechanical and electronic control panel solutions from Rajkot, Gujarat.',
    icon: 'vision',
  },
  {
    id: 'manufacturing-capabilities',
    index: '05',
    title: 'Manufacturing Capabilities',
    description:
      'In-house manufacturing of dynamic, vertical, and special-purpose balancing machines together with balancing machine control panels at R.K. Industrial Park.',
    icon: 'capabilities',
  },
  {
    id: 'customer-requirements',
    index: '06',
    title: 'Customer Requirements',
    description:
      'Serving industrial buyers requiring mechanical and electronic balancing solutions, supported by direct executive enquiry handling for machine requirements.',
    icon: 'requirements',
  },
];

/**
 * Resolves the responsive column count matching Tailwind grid-cols-1 md:grid-cols-2 lg:grid-cols-3.
 */
export function resolveWhyChooseGridColumns(viewportWidth: number): 1 | 2 | 3 {
  if (viewportWidth >= 1024) return 3;
  if (viewportWidth >= 768) return 2;
  return 1;
}

/**
 * Resolves alternating row-level custom card shapes:
 * - Desktop (3 cols): Row 1 (01-03) -> cut-top; Row 2 (04-06) -> cut-bottom
 * - Tablet (2 cols): Row 1 (01-02) -> cut-top; Row 2 (03-04) -> cut-bottom; Row 3 (05-06) -> cut-top
 * - Mobile (1 col): Alternates cut-top / cut-bottom card by card
 */
export function resolveWhyChooseCardShape(
  cardIndex: number,
  columns: 1 | 2 | 3,
): WhyChooseCardShape {
  const rowIndex = Math.floor(Math.max(0, cardIndex) / columns);
  return rowIndex % 2 === 0 ? 'cut-top' : 'cut-bottom';
}
