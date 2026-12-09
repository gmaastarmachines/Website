import {useCallback, useEffect, useState} from 'react';
import {PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory} from './data/catalog';
import {getCategoryBySlug, getProductsByCategory} from './utils/catalogHelpers';
import type {NavSectionId} from './utils/scrollSpy';
import {
  applyDocumentSeoMetadata,
  resolveInitialRouteState,
  resolvePageMetadata,
} from './utils/seoMetadata';
import {
  DEFAULT_PATTERN_ID,
  DEFAULT_THEME_ID,
  getThemeDefinition,
} from './utils/themeConfig';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {TrustedBySection} from './components/TrustedBySection';
import {AboutSection} from './components/AboutSection';
import {ProductsSection} from './components/ProductsSection';
import {ProductDetailPanel} from './components/ProductDetailPanel';
import {ControlPanelsSection} from './components/ControlPanelsSection';
import {WhyChooseSection} from './components/WhyChooseSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';

export default function App() {
  const [initialRoute] = useState(() =>
    typeof window !== 'undefined'
      ? resolveInitialRouteState(window.location.pathname, window.location.hash)
      : {sectionId: null, categorySlug: null},
  );

  const [activeSection, setActiveSection] = useState<NavSectionId | null>(
    initialRoute.sectionId,
  );
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(() =>
    initialRoute.categorySlug ? getCategoryBySlug(initialRoute.categorySlug) ?? null : null,
  );
  const [preselectedProduct, setPreselectedProduct] = useState<string>(
    PRODUCT_CATEGORIES[0].name,
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const themeMode = getThemeDefinition(DEFAULT_THEME_ID).mode;

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  // Scroll to target section if the app is opened directly on /about, /products, or /products/<slug>
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const parsed = resolveInitialRouteState(window.location.pathname, window.location.hash);
    if (!parsed.sectionId && !parsed.categorySlug) return;

    const targetId = parsed.categorySlug ? 'product-details' : parsed.sectionId;
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({behavior: 'auto', block: 'start'});
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, []);

  // Keep section/category state synchronized on browser history or hash changes
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const syncFromLocation = () => {
      const parsed = resolveInitialRouteState(window.location.pathname, window.location.hash);
      setActiveSection(parsed.sectionId);
      setSelectedCategory(
        parsed.categorySlug ? getCategoryBySlug(parsed.categorySlug) ?? null : null,
      );
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // Synchronize document <title>, meta description, Open Graph, Twitter cards, canonical URL & JSON-LD
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const metadata = resolvePageMetadata({
      activeSection,
      selectedCategory,
      pathname: window.location.pathname,
      hash: window.location.hash,
      origin: window.location.origin,
    });
    applyDocumentSeoMetadata(metadata);
  }, [activeSection, selectedCategory]);

  const handleActiveSectionChange = useCallback((section: NavSectionId | null) => {
    setActiveSection((prev) => (prev === section ? prev : section));
  }, []);

  const scrollToElement = (elementId: string) => {
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleEnquireForProduct = (productName: string) => {
    setPreselectedProduct(productName);
    setActiveSection('contact');
    scrollToElement('contact');
    setTimeout(() => {
      const nameInput = document.getElementById('enquiry-full-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({preventScroll: true});
      }
    }, 350);
  };

  const handleSelectCategory = (category: ProductCategory) => {
    setSelectedCategory(category);
    setActiveSection('products');
    setTimeout(() => {
      scrollToElement('product-details');
    }, 60);
  };

  const handleCloseCategory = () => {
    setSelectedCategory(null);
  };

  return (
    <div
      data-theme={DEFAULT_THEME_ID}
      data-pattern={DEFAULT_PATTERN_ID}
      className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]"
    >
      {mapsQuotaExceeded && (
        <div className="bg-amber-950 border-b border-amber-700 text-amber-100 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-200 hover:text-white"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        initialSection={initialRoute.sectionId}
        onEnquireClick={() => handleEnquireForProduct(preselectedProduct)}
        onActiveSectionChange={handleActiveSectionChange}
      />

      <main className="flex-1">
        <HeroSection
          themeMode={themeMode}
          onEnquireClick={() => handleEnquireForProduct('General Manufacturing Enquiry')}
          onExploreProducts={() => {
            setActiveSection('products');
            scrollToElement('products');
          }}
        />

        <TrustedBySection />

        <AboutSection />

        <ProductsSection
          themeMode={themeMode}
          selectedCategoryId={selectedCategory?.id ?? null}
          onSelectCategory={handleSelectCategory}
          onEnquireCategory={handleEnquireForProduct}
        />

        {selectedCategory && (
          <ProductDetailPanel
            themeMode={themeMode}
            category={selectedCategory}
            products={getProductsByCategory(selectedCategory.id, PRODUCTS)}
            onClose={handleCloseCategory}
            onEnquire={handleEnquireForProduct}
          />
        )}

        <ControlPanelsSection
          themeMode={themeMode}
          onEnquireControlPanels={() =>
            handleEnquireForProduct('Touchscreen Encoder Technology Control Panels')
          }
        />

        <WhyChooseSection />

        <ContactSection preselectedProduct={preselectedProduct} />
      </main>

      <Footer />
    </div>
  );
}
