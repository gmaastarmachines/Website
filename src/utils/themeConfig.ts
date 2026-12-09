export type SiteThemeId =
  | 'white-grid'
  | 'white-dot'
  | 'steel-blue'
  | 'titanium-light'
  | 'midnight-industrial'
  | 'graphite-amber'
  | 'obsidian-crimson'
  | 'emerald-encoder'
  | 'slate-bronze';

export type SurfacePatternId =
  | 'grid'
  | 'dots'
  | 'hatch'
  | 'dual-grid'
  | 'mesh'
  | 'none';

export interface SiteThemeDefinition {
  id: SiteThemeId;
  name: string;
  shortLabel: string;
  description: string;
  mode: 'light' | 'dark';
  defaultPattern: SurfacePatternId;
  swatches: [string, string, string];
}

export interface SurfacePatternDefinition {
  id: SurfacePatternId;
  name: string;
  shortLabel: string;
}

export const DEFAULT_THEME_ID: SiteThemeId = 'midnight-industrial';
export const DEFAULT_PATTERN_ID: SurfacePatternId = 'grid';
export const THEME_STORAGE_KEY = 'gmaastar-site-theme';
export const PATTERN_STORAGE_KEY = 'gmaastar-surface-pattern';

export const SURFACE_PATTERNS: SurfacePatternDefinition[] = [
  {id: 'grid', name: 'Blueprint Grid', shortLabel: 'Grid'},
  {id: 'dots', name: 'CAD Micro-Dots', shortLabel: 'Dots'},
  {id: 'hatch', name: 'Diagonal Hatch', shortLabel: 'Hatch'},
  {id: 'dual-grid', name: 'Dual Engineering Graph', shortLabel: 'Dual Graph'},
  {id: 'mesh', name: 'Isometric Mesh', shortLabel: 'Mesh'},
  {id: 'none', name: 'Solid Clean', shortLabel: 'Solid'},
];

export const SITE_THEMES: SiteThemeDefinition[] = [
  {
    id: 'white-grid',
    name: 'Precision White (Grid)',
    shortLabel: 'White Grid',
    description: 'Clean white canvas with architectural blueprint grid lines across all sections.',
    mode: 'light',
    defaultPattern: 'grid',
    swatches: ['#FFFFFF', '#F3F7FB', '#0066B3'],
  },
  {
    id: 'white-dot',
    name: 'Studio White (Dot Pattern)',
    shortLabel: 'White Dots',
    description: 'Pure white surfaces with subtle CAD micro-dot drafting pattern and crisp slate lines.',
    mode: 'light',
    defaultPattern: 'dots',
    swatches: ['#FFFFFF', '#F8FAFC', '#0F172A'],
  },
  {
    id: 'steel-blue',
    name: 'Gmaastar Blueprint Blue',
    shortLabel: 'Blueprint Blue',
    description: 'Cohesive sky-blue and white engineering bands inspired by the official business card.',
    mode: 'light',
    defaultPattern: 'grid',
    swatches: ['#EBF4FB', '#FFFFFF', '#0066B3'],
  },
  {
    id: 'titanium-light',
    name: 'Brushed Titanium (Dual Graph)',
    shortLabel: 'Titanium Light',
    description: 'Machined silver-slate surfaces with minor/major CAD graph lines and cobalt accents.',
    mode: 'light',
    defaultPattern: 'dual-grid',
    swatches: ['#F2F4F8', '#FFFFFF', '#334155'],
  },
  {
    id: 'midnight-industrial',
    name: 'Deep Industrial Navy',
    shortLabel: 'Industrial Navy',
    description: 'Unified dark navy precision theme with cobalt accents and architectural grid.',
    mode: 'dark',
    defaultPattern: 'grid',
    swatches: ['#0B172A', '#132440', '#38BDF8'],
  },
  {
    id: 'graphite-amber',
    name: 'Machined Graphite (Amber)',
    shortLabel: 'Graphite Amber',
    description: 'Dark CNC charcoal steel with high-contrast safety amber accents and CAD micro-dots.',
    mode: 'dark',
    defaultPattern: 'dots',
    swatches: ['#111317', '#1A1E26', '#FBBF24'],
  },
  {
    id: 'obsidian-crimson',
    name: 'Obsidian Signal (Crimson)',
    shortLabel: 'Obsidian Red',
    description: 'Carbon-steel dark palette paired with Gmaastar emblem crimson and 45° diagonal hatch.',
    mode: 'dark',
    defaultPattern: 'hatch',
    swatches: ['#0D1117', '#161B22', '#C8232C'],
  },
  {
    id: 'emerald-encoder',
    name: 'CNC Emerald Dark (Dual Graph)',
    shortLabel: 'Emerald Dark',
    description: 'Deep industrial slate-teal with optical encoder emerald accents and dual CAD graph.',
    mode: 'dark',
    defaultPattern: 'dual-grid',
    swatches: ['#071719', '#0E2428', '#2DD4BF'],
  },
  {
    id: 'slate-bronze',
    name: 'Foundry Bronze (Isometric)',
    shortLabel: 'Foundry Bronze',
    description: 'Forged dark iron-slate with machined bronze highlights and isometric drafting mesh.',
    mode: 'dark',
    defaultPattern: 'mesh',
    swatches: ['#14151A', '#1E2028', '#FB923C'],
  },
];

export function resolveSiteThemeId(value: string | null | undefined): SiteThemeId {
  const match = SITE_THEMES.find((theme) => theme.id === value);
  return match ? match.id : DEFAULT_THEME_ID;
}

export function resolveSurfacePatternId(
  value: string | null | undefined,
  fallback: SurfacePatternId = DEFAULT_PATTERN_ID,
): SurfacePatternId {
  const match = SURFACE_PATTERNS.find((pattern) => pattern.id === value);
  return match ? match.id : fallback;
}

export function getThemeDefinition(id: SiteThemeId): SiteThemeDefinition {
  return SITE_THEMES.find((theme) => theme.id === id) ?? SITE_THEMES[0];
}

export function getThemesByMode(mode: 'light' | 'dark'): SiteThemeDefinition[] {
  return SITE_THEMES.filter((theme) => theme.mode === mode);
}

export function getPatternDefinition(id: SurfacePatternId): SurfacePatternDefinition {
  return SURFACE_PATTERNS.find((pattern) => pattern.id === id) ?? SURFACE_PATTERNS[0];
}
