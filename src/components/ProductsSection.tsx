import React, {useState} from 'react';
import {ArrowUpRight, FileText} from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategory,
} from '../data/catalog';
import {getProductsByCategory} from '../utils/catalogHelpers';
import {CategorySchematic} from './BrandMark';

interface ProductsSectionProps {
  selectedCategoryId: string | null;
  onSelectCategory: (category: ProductCategory) => void;
  onEnquireCategory: (categoryName: string) => void;
  themeMode: 'light' | 'dark';
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  selectedCategoryId,
  onSelectCategory,
  onEnquireCategory,
  themeMode,
}) => {
  const [activeImageByCategory, setActiveImageByCategory] = useState<Record<string, number>>({});

  return (
    <section
      id="products"
      className="py-16 lg:py-24 bg-[var(--surface-page)] border-b border-[var(--border-subtle)] transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-[var(--accent-text)]">Product Categories</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight headline-balance">
              Balancing Machines &amp; Control Panel Lines
            </h2>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Explore our four core manufacturing categories. Individual machine models, official
              machine photographs, demonstration videos, and verified technical specifications are
              structured to populate directly within each category as materials are published.
            </p>
          </div>

          <div className="text-sm text-[var(--text-secondary)] lg:text-right">
            <span className="font-mono tabular-nums font-medium text-[var(--text-primary)]">
              {PRODUCT_CATEGORIES.length} Core Categories
            </span>
            <span className="mx-2 text-[var(--text-muted)]" aria-hidden="true">
              ·
            </span>
            <span>
              {PRODUCTS.length > 0
                ? `${PRODUCTS.length} Verified Models Listed`
                : 'Machine Specifications Added Upon Release'}
            </span>
          </div>
        </div>

        {/* Product Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PRODUCT_CATEGORIES.map((category) => {
            const categoryProducts = getProductsByCategory(category.id, PRODUCTS);
            const isSelected = selectedCategoryId === category.id;

            return (
              <article
                key={category.id}
                className={`rounded-lg bg-[var(--surface-card)] border transition-colors duration-150 flex flex-col justify-between ${
                  isSelected
                    ? 'border-[var(--accent-primary)] ring-1 ring-[#0066B3]/25'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Category Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                        Category {category.index}
                      </p>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                        {category.name}
                      </h3>
                    </div>
                  </div>

                  {/* Category Photo or Schematic Preview Panel */}
                  {category.images && category.images.length > 0 ? (
                    <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] overflow-hidden">
                      <img
                        src={
                          category.images[activeImageByCategory[category.id] ?? 0]?.src ??
                          category.images[0].src
                        }
                        alt={
                          category.images[activeImageByCategory[category.id] ?? 0]?.alt ??
                          category.images[0].alt
                        }
                        loading="lazy"
                        className="max-h-[420px] w-auto max-w-full mx-auto block"
                      />
                      {category.images.length > 1 && (
                        <div className="flex flex-wrap items-center gap-2.5 p-2.5 border-t border-[var(--border-subtle)] bg-[var(--surface-card-muted)]">
                          {category.images.map((photo, idx) => {
                            const isCurrent = (activeImageByCategory[category.id] ?? 0) === idx;
                            return (
                              <button
                                key={photo.id}
                                type="button"
                                onClick={() =>
                                  setActiveImageByCategory((prev) => ({
                                    ...prev,
                                    [category.id]: idx,
                                  }))
                                }
                                aria-label={`Show photo ${idx + 1} of ${category.name}`}
                                aria-pressed={isCurrent}
                                className={`rounded border overflow-hidden cursor-pointer bg-[var(--surface-card)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                                  isCurrent
                                    ? 'border-[var(--accent-text)] ring-2 ring-[#38BDF8]/30'
                                    : 'border-[var(--border-subtle)] opacity-80 hover:opacity-100'
                                }`}
                              >
                                <img
                                  src={photo.src}
                                  alt={photo.alt}
                                  loading="lazy"
                                  className="h-12 w-auto block"
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] theme-pattern-surface p-4">
                      <CategorySchematic
                        type={category.schematicType}
                        themeMode={themeMode}
                        className="w-full h-32"
                      />
                      <p className="mt-2 text-xs text-[var(--text-muted)] text-right">
                        Engineering diagram · Official machine photos added when supplied
                      </p>
                    </div>
                  )}

                  {/* Verified Summary */}
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {category.summary}
                  </p>

                  {/* Verified Scope Notes */}
                  <ul className="space-y-2 text-sm text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-4">
                    {category.verifiedScope.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Footer */}
                <div className="px-6 sm:px-8 py-4 border-t border-[var(--border-subtle)] bg-[var(--surface-card-muted)] rounded-b-lg flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    aria-label={`View product details for ${category.name}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-text)] hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {categoryProducts.length > 0
                        ? `View ${categoryProducts.length} Model${categoryProducts.length === 1 ? '' : 's'}`
                        : 'View Product Details'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnquireCategory(category.name)}
                    aria-label={`Enquire about ${category.name}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] bg-[var(--surface-card)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
