export type NavSectionId =
  | 'about'
  | 'products'
  | 'control-panels'
  | 'why-choose-us'
  | 'contact';

export interface NavSectionItem {
  id: NavSectionId;
  label: string;
  href: `#${NavSectionId}`;
}

export interface SectionGeometry {
  id: NavSectionId;
  top: number;
  height: number;
}

export const NAV_SECTIONS: NavSectionItem[] = [
  {id: 'about', label: 'About', href: '#about'},
  {id: 'products', label: 'Products', href: '#products'},
  {id: 'control-panels', label: 'Control Panels', href: '#control-panels'},
  {id: 'why-choose-us', label: 'Why Choose Us', href: '#why-choose-us'},
  {id: 'contact', label: 'Contact', href: '#contact'},
];

/**
 * Resolves which navigation section is currently active based on document geometry
 * and scroll position. Handles Hero (#top), upward/downward scrolling, and bottom-of-page.
 */
export function resolveActiveNavSection(
  sections: SectionGeometry[],
  scrollY: number,
  viewportHeight: number,
  documentHeight: number,
  headerOffset: number,
): NavSectionId | null {
  if (sections.length === 0) return null;

  const sorted = [...sections].sort((a, b) => a.top - b.top);
  const safeScrollY = Math.max(0, scrollY);
  const safeViewport = Math.max(1, viewportHeight);
  const safeHeader = Math.max(0, headerOffset);

  // Activation line positioned comfortably below the sticky header
  const activationLine = safeScrollY + safeHeader + Math.min(safeViewport * 0.25, 160);

  // While viewing the Hero section above the first nav section, keep all items inactive
  if (activationLine < sorted[0].top) {
    return null;
  }

  // When scrolled to the bottom of the page, ensure the final section is highlighted
  if (documentHeight > 0 && safeScrollY + safeViewport >= documentHeight - 24) {
    return sorted[sorted.length - 1].id;
  }

  let activeId: NavSectionId = sorted[0].id;
  for (const section of sorted) {
    if (section.top <= activationLine) {
      activeId = section.id;
    } else {
      break;
    }
  }

  return activeId;
}

/**
 * Computes the exact scroll-Y offset so the target section heading clears the sticky header.
 */
export function computeSectionScrollTarget(
  sectionTop: number,
  headerHeight: number,
  extraClearance = 4,
): number {
  return Math.max(0, Math.round(sectionTop - Math.max(0, headerHeight) - Math.max(0, extraClearance)));
}
