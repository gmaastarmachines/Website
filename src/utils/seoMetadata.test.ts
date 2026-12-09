import test from 'node:test';
import assert from 'node:assert/strict';
import {PRODUCT_CATEGORIES} from '../data/catalog';
import {
  injectSeoTagsIntoHtml,
  resolveInitialRouteState,
  resolvePageMetadata,
} from './seoMetadata';

test('resolvePageMetadata produces distinct SEO titles, meta descriptions, and OG tags for Home, About, and Products', () => {
  const origin = 'https://gmaastar.example';
  const home = resolvePageMetadata({activeSection: null, origin});
  const about = resolvePageMetadata({activeSection: 'about', origin});
  const products = resolvePageMetadata({activeSection: 'products', origin});

  // All titles & descriptions must be distinct
  assert.notEqual(home.title, about.title);
  assert.notEqual(home.title, products.title);
  assert.notEqual(about.title, products.title);

  assert.notEqual(home.description, about.description);
  assert.notEqual(home.description, products.description);
  assert.notEqual(about.description, products.description);

  assert.equal(about.ogTitle, about.title);
  assert.equal(about.ogDescription, about.description);
  assert.equal(about.canonicalUrl, `${origin}/about`);
  assert.equal(about.jsonLd['@type'], 'AboutPage');

  assert.equal(products.ogTitle, products.title);
  assert.equal(products.ogDescription, products.description);
  assert.equal(products.canonicalUrl, `${origin}/products`);
  assert.equal(products.jsonLd['@type'], 'CollectionPage');
});

test('all section and product category titles (30-60 chars) and descriptions (120-160 chars) meet SEO length guidelines', () => {
  const sectionViews = [null, 'about', 'products', 'control-panels', 'why-choose-us', 'contact'] as const;

  for (const section of sectionViews) {
    const meta = resolvePageMetadata({activeSection: section, origin: 'https://gmaastar.example'});
    assert.ok(
      meta.title.length >= 30 && meta.title.length <= 60,
      `Section ${String(section)} title length ${meta.title.length} outside 30-60: "${meta.title}"`,
    );
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 160,
      `Section ${String(section)} description length ${meta.description.length} outside 120-160: "${meta.description}"`,
    );
  }

  for (const category of PRODUCT_CATEGORIES) {
    const meta = resolvePageMetadata({
      activeSection: 'products',
      selectedCategory: category,
      origin: 'https://gmaastar.example',
    });
    assert.equal(meta.viewKey, 'product-category');
    assert.equal(meta.canonicalUrl, `https://gmaastar.example/products/${category.id}`);
    assert.ok(
      meta.title.length >= 30 && meta.title.length <= 60,
      `Category ${category.id} title length ${meta.title.length} outside 30-60: "${meta.title}"`,
    );
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 160,
      `Category ${category.id} description length ${meta.description.length} outside 120-160: "${meta.description}"`,
    );
  }
});

test('resolveInitialRouteState parses clean paths, product category routes, and anchor hashes', () => {
  assert.deepEqual(resolveInitialRouteState('/about', ''), {
    sectionId: 'about',
    categorySlug: null,
  });
  assert.deepEqual(resolveInitialRouteState('/products', ''), {
    sectionId: 'products',
    categorySlug: null,
  });
  assert.deepEqual(resolveInitialRouteState('/products/dynamic-balancing-machines', ''), {
    sectionId: 'products',
    categorySlug: 'dynamic-balancing-machines',
  });
  assert.deepEqual(resolveInitialRouteState('/', '#about'), {
    sectionId: 'about',
    categorySlug: null,
  });
  assert.deepEqual(resolveInitialRouteState('/', '#products'), {
    sectionId: 'products',
    categorySlug: null,
  });
  assert.deepEqual(resolveInitialRouteState('/unknown-path', ''), {
    sectionId: null,
    categorySlug: null,
  });
});

test('injectSeoTagsIntoHtml replaces title, meta description, OG/Twitter tags, canonical, and JSON-LD cleanly', () => {
  const baseHtml = `<!doctype html><html><head><title>Old</title><meta name="description" content="Old desc" /><meta property="og:title" content="Old" /><meta property="og:description" content="Old" /></head><body></body></html>`;
  const aboutMeta = resolvePageMetadata({
    pathname: '/about',
    origin: 'https://gmaastar.example',
  });
  const injected = injectSeoTagsIntoHtml(baseHtml, aboutMeta);

  assert.ok(injected.includes(`<title>${aboutMeta.title}</title>`));
  assert.ok(injected.includes(`property="og:title" content="${aboutMeta.ogTitle}"`));
  assert.ok(injected.includes(`property="og:url" content="https://gmaastar.example/about"`));
  assert.ok(injected.includes(`rel="canonical" href="https://gmaastar.example/about"`));
  assert.ok(injected.includes(`id="gmaastar-structured-data"`));
  assert.ok(injected.includes(`"@type":"AboutPage"`));
});
