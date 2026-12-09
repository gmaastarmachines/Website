import React, {useEffect, useState} from 'react';
import {ArrowRight, Film, Image as ImageIcon, Layers, ListChecks, X} from 'lucide-react';
import {
  type ProductCategory,
  type ProductModel,
} from '../data/catalog';
import {CategorySchematic} from './BrandMark';

interface ProductDetailPanelProps {
  category: ProductCategory;
  products: ProductModel[];
  onClose: () => void;
  onEnquire: (productName: string) => void;
  themeMode: 'light' | 'dark';
}

export const ProductDetailPanel: React.FC<ProductDetailPanelProps> = ({
  category,
  products,
  onClose,
  onEnquire,
  themeMode,
}) => {
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [activeCategoryPhotoIndex, setActiveCategoryPhotoIndex] = useState(0);

  useEffect(() => {
    setActiveProductIndex(0);
    setActivePhotoIndex(0);
    setActiveCategoryPhotoIndex(0);
  }, [category.id]);

  const activeProduct = products[activeProductIndex] ?? null;
  const categoryImages = category.images ?? [];

  return (
    <section
      id="product-details"
      aria-label={`${category.name} Product Details`}
      className="py-12 lg:py-16 bg-[var(--surface-alt)] border-b border-[var(--border-subtle)] transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-card)] overflow-hidden">
          {/* Top Bar */}
          <div className="px-6 sm:px-8 py-5 bg-[var(--surface-card-muted)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
                Category {category.index} · Product Detail View
              </p>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                {activeProduct ? activeProduct.name : category.name}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-[var(--surface-card)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
              aria-label={`Close ${category.name} details`}
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Close Details</span>
            </button>
          </div>

          {/* Model Switcher if multiple models exist */}
          {products.length > 1 && (
            <div className="px-6 sm:px-8 py-3 bg-[var(--surface-card)] border-b border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
              {products.map((product, index) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setActiveProductIndex(index);
                    setActivePhotoIndex(0);
                  }}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeProductIndex === index
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'bg-[var(--surface-card-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {product.name}
                </button>
              ))}
            </div>
          )}

          {/* Populated Verified Product Detail Layout */}
          {activeProduct ? (
            <div className="p-6 sm:p-8 space-y-10 bg-[var(--surface-card)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Media Gallery */}
                <div className="lg:col-span-6 space-y-4">
                  {activeProduct.photos.length > 0 ? (
                    <>
                      <div className="rounded-md border border-[var(--border-subtle)] overflow-hidden bg-[var(--surface-card-muted)]">
                        <img
                          src={activeProduct.photos[activePhotoIndex]?.src}
                          alt={activeProduct.photos[activePhotoIndex]?.alt || activeProduct.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto block"
                        />
                      </div>
                      {activeProduct.photos.length > 1 && (
                        <div className="grid grid-cols-4 gap-3">
                          {activeProduct.photos.map((photo, idx) => (
                            <button
                              key={photo.id}
                              type="button"
                              onClick={() => setActivePhotoIndex(idx)}
                              className={`rounded border overflow-hidden cursor-pointer bg-[var(--surface-card-muted)] ${
                                activePhotoIndex === idx
                                  ? 'border-[var(--accent-primary)] ring-2 ring-[#0066B3]/30'
                                  : 'border-[var(--border-subtle)]'
                              }`}
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                referrerPolicy="no-referrer"
                                className="w-full h-auto block"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="aspect-[4/3] rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] theme-pattern-surface p-6 flex flex-col items-center justify-center text-center">
                      <CategorySchematic
                        type={category.schematicType}
                        themeMode={themeMode}
                        className="w-full max-w-xs h-36"
                      />
                      <p className="mt-4 text-sm text-[var(--text-secondary)]">
                        Verified photographs for this model will be displayed here.
                      </p>
                    </div>
                  )}
                </div>

                {/* Product Summary & CTA */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-[var(--accent-text)]">{category.name}</p>
                    <h4 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                      {activeProduct.name}
                    </h4>
                    <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                      {activeProduct.description}
                    </p>
                  </div>

                  {activeProduct.features.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                      <h5 className="font-display font-semibold text-base text-[var(--text-primary)]">
                        Verified Features
                      </h5>
                      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                        {activeProduct.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeProduct.applications.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                      <h5 className="font-display font-semibold text-base text-[var(--text-primary)]">
                        Applications
                      </h5>
                      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                        {activeProduct.applications.map((app) => (
                          <li key={app} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] shrink-0" />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onEnquire(activeProduct.name)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Enquire About {activeProduct.name}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Specifications Table */}
              {activeProduct.specifications.length > 0 && (
                <div className="space-y-3">
                  <h5 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                    Technical Specifications
                  </h5>
                  <div className="overflow-x-auto rounded-md border border-[var(--border-subtle)]">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead className="bg-[var(--surface-card-muted)] border-b border-[var(--border-subtle)] text-[var(--text-primary)]">
                        <tr>
                          <th className="py-3 px-4 font-semibold">Parameter</th>
                          <th className="py-3 px-4 font-semibold">Specification</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {activeProduct.specifications.map((row) => (
                          <tr key={row.parameter} className="bg-[var(--surface-card)]">
                            <td className="py-3 px-4 font-medium text-[var(--text-primary)]">
                              {row.parameter}
                            </td>
                            <td className="py-3 px-4 font-mono tabular-nums text-[var(--text-secondary)]">
                              {row.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Demonstration Videos */}
              {activeProduct.videos.length > 0 && (
                <div className="space-y-4">
                  <h5 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                    Machine Demonstration Videos
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activeProduct.videos.map((video) => (
                      <div
                        key={video.id}
                        className="rounded-md border border-[var(--border-subtle)] overflow-hidden bg-slate-900"
                      >
                        <video
                          controls
                          preload="metadata"
                          poster={video.poster}
                          className="w-full aspect-video"
                        >
                          <source src={video.src} />
                        </video>
                        <div className="px-4 py-3 bg-[var(--surface-card)] text-sm font-medium text-[var(--text-primary)]">
                          {video.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Initial Ready-to-Populate Blueprint Layout (Zero Fabricated Specs) */
            <div className="p-6 sm:p-8 bg-[var(--surface-card)] space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {categoryImages.length > 0 ? (
                  <div className="lg:col-span-5 space-y-3">
                    <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] overflow-hidden">
                      <img
                        src={categoryImages[activeCategoryPhotoIndex]?.src ?? categoryImages[0].src}
                        alt={categoryImages[activeCategoryPhotoIndex]?.alt ?? category.name}
                        className="max-h-[520px] w-auto max-w-full mx-auto block"
                      />
                    </div>
                    {categoryImages.length > 1 && (
                      <div className="flex flex-wrap items-center gap-2.5">
                        {categoryImages.map((photo, idx) => (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() => setActiveCategoryPhotoIndex(idx)}
                            aria-label={`View photo ${idx + 1} of ${category.name}`}
                            aria-pressed={activeCategoryPhotoIndex === idx}
                            className={`rounded border overflow-hidden cursor-pointer bg-[var(--surface-card-muted)] transition-colors ${
                              activeCategoryPhotoIndex === idx
                                ? 'border-[var(--accent-text)] ring-2 ring-[#38BDF8]/30'
                                : 'border-[var(--border-subtle)] opacity-80 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              className="h-14 w-auto block"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="lg:col-span-5 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] theme-pattern-surface p-6 space-y-4">
                    <CategorySchematic
                      type={category.schematicType}
                      themeMode={themeMode}
                      className="w-full h-44"
                    />
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      Dedicated machine photograph gallery and demonstration video viewer are
                      configured for this category and will display verified assets as provided.
                    </p>
                  </div>
                )}

                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-[var(--accent-text)]">
                      Verified Category Overview
                    </p>
                    <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                      {category.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-4 border-t border-[var(--border-subtle)]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                        <ImageIcon
                          className="w-4 h-4 text-[var(--accent-text)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Machine Photographs</span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        Multi-angle verified machine image gallery isolated per individual model.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                        <ListChecks
                          className="w-4 h-4 text-[var(--accent-text)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Technical Specifications</span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        Structured specification tables populated strictly from verified engineering
                        sheets.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                        <Layers
                          className="w-4 h-4 text-[var(--accent-text)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Features &amp; Applications</span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        Verified mechanical features and industrial applications per machine model.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                        <Film
                          className="w-4 h-4 text-[var(--accent-text)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Demonstration Videos</span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        Dedicated machine video player mapped exclusively to each machine model.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onEnquire(category.name)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                    >
                      <span>Enquire About {category.name}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <p className="text-xs text-[var(--text-muted)]">
                      Direct technical information is available immediately via enquiry or phone.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
