import {PRODUCT_CATEGORIES, type ProductCategory, type ProductCategorySlug} from '../data/catalog.ts';
import {COMPANY_PROFILE} from '../data/company.ts';
import type {NavSectionId} from './scrollSpy.ts';

export type SeoViewKey =
  | 'home'
  | 'about'
  | 'products'
  | 'product-category'
  | 'control-panels'
  | 'why-choose-us'
  | 'contact';

export interface SeoPageMetadata {
  viewKey: SeoViewKey;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogType: 'website';
  ogSiteName: string;
  canonicalUrl: string;
  twitterCard: 'summary_large_image';
  twitterTitle: string;
  twitterDescription: string;
  jsonLd: Record<string, unknown>;
}

export interface ResolveMetadataInput {
  activeSection?: NavSectionId | null;
  selectedCategory?: ProductCategory | null;
  pathname?: string;
  hash?: string;
  origin?: string;
}

export interface ParsedRouteState {
  sectionId: NavSectionId | null;
  categorySlug: ProductCategorySlug | null;
}

const SITE_NAME = COMPANY_PROFILE.name;

interface SectionSeoCopy {
  title: string;
  description: string;
  canonicalPath: string;
  schemaType: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage';
}

const SECTION_SEO_MAP: Record<Exclude<SeoViewKey, 'product-category'>, SectionSeoCopy> = {
  home: {
    title: 'Gmaastar Instruments – Balancing Machines & Controls',
    description:
      'Manufacturers of dynamic, vertical, and special-purpose balancing machines plus touchscreen encoder control panels in Rajkot, Gujarat. Request an enquiry.',
    canonicalPath: '/',
    schemaType: 'WebPage',
  },
  about: {
    title: 'About Gmaastar Instruments – Rajkot Manufacturer',
    description:
      'Learn about Gmaastar Instruments – Machine Controls in R.K. Industrial Park, Rajkot, Gujarat. In-house balancing machine and control panel manufacturing.',
    canonicalPath: '/about',
    schemaType: 'AboutPage',
  },
  products: {
    title: 'Balancing Machines & Control Panels | Gmaastar',
    description:
      'Explore Gmaastar Instruments dynamic, vertical, and special-purpose balancing machines and touchscreen encoder control panels. Request a business quote.',
    canonicalPath: '/products',
    schemaType: 'CollectionPage',
  },
  'control-panels': {
    title: 'Touchscreen Encoder Control Panels | Gmaastar',
    description:
      'In-house touchscreen encoder, computerised, micro with encoder, and digital control panels for all types of balancing machines by Gmaastar Instruments.',
    canonicalPath: '/control-panels',
    schemaType: 'CollectionPage',
  },
  'why-choose-us': {
    title: 'Why Choose Gmaastar? | Balancing Machines & Controls',
    description:
      'Explore Gmaastar Instruments balancing machines, touchscreen control panels, and encoder technology built in Rajkot, Gujarat for industrial needs.',
    canonicalPath: '/why-choose-us',
    schemaType: 'WebPage',
  },
  contact: {
    title: 'Contact Gmaastar Instruments – Rajkot, Gujarat',
    description:
      'Contact Gmaastar Instruments – Machine Controls in R.K. Industrial Park, Rajkot, Gujarat by phone, WhatsApp, or business enquiry form for machine quotes.',
    canonicalPath: '/contact',
    schemaType: 'ContactPage',
  },
};

const CATEGORY_SEO_MAP: Record<
  ProductCategorySlug,
  {title: string; description: string}
> = {
  'dynamic-balancing-machines': {
    title: 'Dynamic Balancing Machines | Gmaastar Instruments',
    description:
      'Explore industrial Dynamic Balancing Machines manufactured in-house by Gmaastar Instruments in Rajkot, Gujarat, with encoder control panel compatibility.',
  },
  'vertical-balancing-machines': {
    title: 'Vertical Balancing Machines | Gmaastar Instruments',
    description:
      'Explore industrial Vertical Balancing Machines manufactured by Gmaastar Instruments – Machine Controls in Rajkot, Gujarat. Request machine details today.',
  },
  'special-purpose-balancing-machines': {
    title: 'Special-Purpose Balancing Machines | Gmaastar',
    description:
      'Discover Special-Purpose Balancing Machines built by Gmaastar Instruments in Rajkot for dedicated industrial balancing needs. Submit an enquiry today.',
  },
  'touchscreen-encoder-control-panels': {
    title: 'Touchscreen Encoder Control Panels | Gmaastar',
    description:
      'Explore fully touchscreen encoder, computerised, micro-encoder, and digital control panels for all balancing machines by Gmaastar Instruments, Rajkot.',
  },
};

const VALID_SECTIONS = new Set<NavSectionId>([
  'about',
  'products',
  'control-panels',
  'why-choose-us',
  'contact',
]);

const VALID_CATEGORY_SLUGS = new Set<ProductCategorySlug>(
  PRODUCT_CATEGORIES.map((category) => category.id),
);

function normalizePathname(pathname: string | undefined): string {
  if (!pathname) return '/';
  const cleaned = pathname.split('?')[0].split('#')[0].trim().toLowerCase();
  if (!cleaned || cleaned === '/') return '/';
  return cleaned.endsWith('/') ? cleaned.slice(0, -1) : cleaned;
}

export function resolveInitialRouteState(
  pathname?: string,
  hash?: string,
): ParsedRouteState {
  const normalizedPath = normalizePathname(pathname);

  if (normalizedPath.startsWith('/products/')) {
    const slugCandidate = normalizedPath.slice('/products/'.length) as ProductCategorySlug;
    if (VALID_CATEGORY_SLUGS.has(slugCandidate)) {
      return {sectionId: 'products', categorySlug: slugCandidate};
    }
    return {sectionId: 'products', categorySlug: null};
  }

  const pathSegment = normalizedPath.slice(1) as NavSectionId;
  if (VALID_SECTIONS.has(pathSegment)) {
    return {sectionId: pathSegment, categorySlug: null};
  }

  const normalizedHash = (hash || '').replace(/^#/, '').trim().toLowerCase();
  if (VALID_SECTIONS.has(normalizedHash as NavSectionId)) {
    return {sectionId: normalizedHash as NavSectionId, categorySlug: null};
  }

  return {sectionId: null, categorySlug: null};
}

function buildOrganizationSchema(canonicalOrigin: string): Record<string, unknown> {
  const sameAs = COMPANY_PROFILE.socialProfiles
    .map((profile) => profile.url)
    .filter((url): url is string => Boolean(url));

  return {
    '@type': 'Organization',
    name: COMPANY_PROFILE.name,
    ...(canonicalOrigin ? {url: canonicalOrigin} : {}),
    telephone: COMPANY_PROFILE.phones.map((phone) => phone.display),
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Plot No. 1, Phase 2, R.K. Industrial Park, Rampara Beti Road, Near Hirasar Airport',
      addressLocality: COMPANY_PROFILE.officialAddress.city,
      addressRegion: COMPANY_PROFILE.officialAddress.state,
      postalCode: COMPANY_PROFILE.officialAddress.postalCode,
      addressCountry: 'IN',
    },
    ...(sameAs.length > 0 ? {sameAs} : {}),
  };
}

export function resolvePageMetadata(input: ResolveMetadataInput): SeoPageMetadata {
  const safeOrigin = (input.origin || '').replace(/\/+$/, '');
  const parsedRoute = resolveInitialRouteState(input.pathname, input.hash);

  // Explicit selected product category takes priority when inspecting a product line
  const resolvedCategory: ProductCategory | null =
    input.selectedCategory ??
    (parsedRoute.categorySlug
      ? PRODUCT_CATEGORIES.find((cat) => cat.id === parsedRoute.categorySlug) ?? null
      : null);

  if (resolvedCategory) {
    const copy = CATEGORY_SEO_MAP[resolvedCategory.id];
    const canonicalPath = `/products/${resolvedCategory.id}`;
    const canonicalUrl = safeOrigin ? `${safeOrigin}${canonicalPath}` : canonicalPath;

    return {
      viewKey: 'product-category',
      title: copy.title,
      description: copy.description,
      ogTitle: copy.title,
      ogDescription: copy.description,
      ogType: 'website',
      ogSiteName: SITE_NAME,
      canonicalUrl,
      twitterCard: 'summary_large_image',
      twitterTitle: copy.title,
      twitterDescription: copy.description,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: resolvedCategory.name,
        description: copy.description,
        url: canonicalUrl,
        about: {
          '@type': 'Product',
          name: resolvedCategory.name,
          description: resolvedCategory.summary,
          brand: {
            '@type': 'Brand',
            name: COMPANY_PROFILE.shortName,
          },
          manufacturer: buildOrganizationSchema(safeOrigin),
        },
      },
    };
  }

  const effectiveSection: NavSectionId | null =
    input.activeSection !== undefined ? input.activeSection : parsedRoute.sectionId;

  const viewKey: Exclude<SeoViewKey, 'product-category'> = effectiveSection ?? 'home';
  const copy = SECTION_SEO_MAP[viewKey];
  const canonicalUrl = safeOrigin ? `${safeOrigin}${copy.canonicalPath}` : copy.canonicalPath;

  return {
    viewKey,
    title: copy.title,
    description: copy.description,
    ogTitle: copy.title,
    ogDescription: copy.description,
    ogType: 'website',
    ogSiteName: SITE_NAME,
    canonicalUrl,
    twitterCard: 'summary_large_image',
    twitterTitle: copy.title,
    twitterDescription: copy.description,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': copy.schemaType,
      name: copy.title,
      description: copy.description,
      url: canonicalUrl,
      publisher: buildOrganizationSchema(safeOrigin),
      ...(viewKey === 'about'
        ? {mainEntity: buildOrganizationSchema(safeOrigin)}
        : {}),
      ...(viewKey === 'products'
        ? {
            mainEntity: {
              '@type': 'ItemList',
              name: 'Gmaastar Instruments Balancing Machine & Control Panel Categories',
              itemListElement: PRODUCT_CATEGORIES.map((category, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: category.name,
                url: safeOrigin
                  ? `${safeOrigin}/products/${category.id}`
                  : `/products/${category.id}`,
              })),
            },
          }
        : {}),
    },
  };
}

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
): void {
  if (typeof document === 'undefined') return;
  const selector = `meta[${attrName}="${attrValue}"]`;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  if (typeof document === 'undefined' || !href) return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertStructuredDataScript(jsonLd: Record<string, unknown>): void {
  if (typeof document === 'undefined') return;
  const scriptId = 'gmaastar-structured-data';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

/**
 * Synchronizes document <head> title, meta description, Open Graph, Twitter card,
 * canonical link, and Schema.org JSON-LD tags for the active page/section view.
 */
export function applyDocumentSeoMetadata(metadata: SeoPageMetadata): void {
  if (typeof document === 'undefined') return;

  document.title = metadata.title;
  upsertMetaTag('name', 'description', metadata.description);
  upsertMetaTag('property', 'og:type', metadata.ogType);
  upsertMetaTag('property', 'og:site_name', metadata.ogSiteName);
  upsertMetaTag('property', 'og:title', metadata.ogTitle);
  upsertMetaTag('property', 'og:description', metadata.ogDescription);
  upsertMetaTag('property', 'og:url', metadata.canonicalUrl);
  upsertMetaTag('name', 'twitter:card', metadata.twitterCard);
  upsertMetaTag('name', 'twitter:title', metadata.twitterTitle);
  upsertMetaTag('name', 'twitter:description', metadata.twitterDescription);
  upsertCanonicalLink(metadata.canonicalUrl);
  upsertStructuredDataScript(metadata.jsonLd);
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLdForHtml(jsonLd: Record<string, unknown>): string {
  return JSON.stringify(jsonLd).replace(/</g, '\\u003c');
}

/**
 * Injects route-specific SEO, Open Graph, Twitter, canonical, and JSON-LD tags
 * into initial HTML served by Express so search engine crawlers receive accurate metadata immediately.
 */
export function injectSeoTagsIntoHtml(html: string, metadata: SeoPageMetadata): string {
  let result = html;

  result = result.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(metadata.title)}</title>`,
  );

  const replaceMeta = (attrName: 'name' | 'property', key: string, content: string) => {
    const regex = new RegExp(
      `<meta\\s+[^>]*${attrName}=["']${key}["'][^>]*>`,
      'i',
    );
    const tag = `<meta ${attrName}="${key}" content="${escapeHtmlAttr(content)}" />`;
    if (regex.test(result)) {
      result = result.replace(regex, tag);
    } else {
      result = result.replace(/<\/head>/i, `    ${tag}\n  </head>`);
    }
  };

  replaceMeta('name', 'description', metadata.description);
  replaceMeta('property', 'og:type', metadata.ogType);
  replaceMeta('property', 'og:site_name', metadata.ogSiteName);
  replaceMeta('property', 'og:title', metadata.ogTitle);
  replaceMeta('property', 'og:description', metadata.ogDescription);
  replaceMeta('property', 'og:url', metadata.canonicalUrl);
  replaceMeta('name', 'twitter:card', metadata.twitterCard);
  replaceMeta('name', 'twitter:title', metadata.twitterTitle);
  replaceMeta('name', 'twitter:description', metadata.twitterDescription);

  const canonicalTag = `<link rel="canonical" href="${escapeHtmlAttr(metadata.canonicalUrl)}" />`;
  if (/<link\s+[^>]*rel=["']canonical["'][^>]*>/i.test(result)) {
    result = result.replace(/<link\s+[^>]*rel=["']canonical["'][^>]*>/i, canonicalTag);
  } else {
    result = result.replace(/<\/head>/i, `    ${canonicalTag}\n  </head>`);
  }

  const jsonLdScript = `<script id="gmaastar-structured-data" type="application/ld+json">${safeJsonLdForHtml(metadata.jsonLd)}</script>`;
  if (/<script\s+[^>]*id=["']gmaastar-structured-data["'][^>]*>[\s\S]*?<\/script>/i.test(result)) {
    result = result.replace(
      /<script\s+[^>]*id=["']gmaastar-structured-data["'][^>]*>[\s\S]*?<\/script>/i,
      jsonLdScript,
    );
  } else {
    result = result.replace(/<\/head>/i, `    ${jsonLdScript}\n  </head>`);
  }

  return result;
}
