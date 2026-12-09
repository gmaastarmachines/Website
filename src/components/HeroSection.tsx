import React from 'react';
import {ArrowRight, PhoneCall} from 'lucide-react';
import {COMPANY_PROFILE} from '../data/company';
import {PRODUCT_CATEGORIES} from '../data/catalog';

interface HeroSectionProps {
  onEnquireClick: () => void;
  onExploreProducts: () => void;
  themeMode: 'light' | 'dark';
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onEnquireClick,
  onExploreProducts,
  themeMode,
}) => {
  const isDark = themeMode === 'dark';

  return (
    <section
      id="top"
      className="relative bg-[var(--surface-page)] text-[var(--text-primary)] border-b border-[var(--border-subtle)] overflow-hidden transition-colors duration-150"
    >
      <div className="theme-pattern-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Primary Value Proposition */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-sm text-[var(--text-secondary)] tracking-wide">
                  <span className="font-medium text-[var(--accent-text)]">
                    {COMPANY_PROFILE.name}
                  </span>
                  <span className="mx-2 text-[var(--text-muted)]" aria-hidden="true">
                    ·
                  </span>
                  <span>Rajkot, Gujarat, India</span>
                </p>

                <h1 className="font-display font-bold text-[var(--text-primary)] tracking-tight leading-[1.08] headline-balance text-[clamp(2.25rem,4.2vw,3.75rem)]">
                  Industrial Balancing Machines &amp; Encoder Technology Control Panels
                </h1>

                <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  Manufacturers of Dynamic Balancing Machines, Vertical Balancing Machines,
                  Special-Purpose Balancing Machines, and Fully Touchscreen Encoder Technology
                  Control Panels for all types of balancing machines.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onEnquireClick}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <span>Request Business Enquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreProducts}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[var(--text-primary)] bg-[var(--surface-card)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] border border-[var(--border-strong)] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <span>Explore Product Categories</span>
                </button>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
                <span className="text-[var(--text-muted)]">
                  Direct Desk: {COMPANY_PROFILE.contactPerson.name} ({COMPANY_PROFILE.contactPerson.role})
                </span>
                <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums text-xs sm:text-sm">
                  {COMPANY_PROFILE.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-text)] underline-offset-4 hover:underline"
                    >
                      <PhoneCall
                        className="w-3.5 h-3.5 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Precision Engineering Technical Schematic */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-4 text-xs pb-4 border-b border-[var(--border-subtle)]">
                  <span className="font-medium text-[var(--text-primary)]">
                    Rotational Axis &amp; Encoder Architecture
                  </span>
                  <span className="font-mono text-[var(--text-muted)] whitespace-nowrap shrink-0">
                    Schematic View
                  </span>
                </div>

                <div className="py-6 flex items-center justify-center">
                  <svg
                    viewBox="0 0 420 230"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-auto max-h-56"
                    role="img"
                    aria-label="Engineering schematic showing dual-plane balancing rotor axis with encoder angle reference"
                  >
                    <line
                      x1="20"
                      y1="115"
                      x2="400"
                      y2="115"
                      stroke={isDark ? '#38BDF8' : '#0066B3'}
                      strokeWidth="1.2"
                      strokeDasharray="6 4"
                      strokeOpacity="0.65"
                    />
                    <line
                      x1="125"
                      y1="24"
                      x2="125"
                      y2="200"
                      stroke="#C8232C"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                      strokeOpacity="0.85"
                    />
                    <line
                      x1="255"
                      y1="24"
                      x2="255"
                      y2="200"
                      stroke="#C8232C"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                      strokeOpacity="0.85"
                    />

                    <rect
                      x="44"
                      y="176"
                      width="292"
                      height="18"
                      rx="2"
                      stroke={isDark ? '#475569' : '#334155'}
                      strokeWidth="1.5"
                      fill={isDark ? '#0B172A' : '#EFF4FA'}
                    />
                    <path
                      d="M74 176V128H96V176"
                      stroke={isDark ? '#94A3B8' : '#0B172A'}
                      strokeWidth="1.5"
                      fill={isDark ? '#132440' : '#FFFFFF'}
                    />
                    <path
                      d="M284 176V128H306V176"
                      stroke={isDark ? '#94A3B8' : '#0B172A'}
                      strokeWidth="1.5"
                      fill={isDark ? '#132440' : '#FFFFFF'}
                    />
                    <rect
                      x="64"
                      y="108"
                      width="254"
                      height="14"
                      rx="2"
                      stroke={isDark ? '#CBD5E1' : '#0B172A'}
                      strokeWidth="1.5"
                      fill={isDark ? '#1E3A5F' : '#DBEAFE'}
                    />
                    <rect
                      x="114"
                      y="76"
                      width="152"
                      height="78"
                      rx="3"
                      stroke={isDark ? '#E2E8F0' : '#0B172A'}
                      strokeWidth="1.75"
                      fill={isDark ? '#0F294A' : '#FFFFFF'}
                    />
                    <line
                      x1="142"
                      y1="76"
                      x2="142"
                      y2="154"
                      stroke={isDark ? '#38BDF8' : '#0066B3'}
                      strokeWidth="1"
                      strokeOpacity="0.35"
                    />
                    <line
                      x1="238"
                      y1="76"
                      x2="238"
                      y2="154"
                      stroke={isDark ? '#38BDF8' : '#0066B3'}
                      strokeWidth="1"
                      strokeOpacity="0.35"
                    />

                    <circle
                      cx="358"
                      cy="115"
                      r="36"
                      stroke={isDark ? '#38BDF8' : '#0066B3'}
                      strokeWidth="1.5"
                      fill={isDark ? '#0B172A' : '#F8FAFC'}
                    />
                    <circle
                      cx="358"
                      cy="115"
                      r="24"
                      stroke={isDark ? '#475569' : '#94A3B8'}
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <circle cx="358" cy="115" r="6" fill="#0066B3" />
                    <line x1="358" y1="115" x2="383" y2="92" stroke="#C8232C" strokeWidth="2" />
                    <circle cx="383" cy="92" r="3.5" fill="#C8232C" />

                    <text
                      x="112"
                      y="214"
                      fill={isDark ? '#94A3B8' : '#475569'}
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      Plane A
                    </text>
                    <text
                      x="242"
                      y="214"
                      fill={isDark ? '#94A3B8' : '#475569'}
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      Plane B
                    </text>
                    <text
                      x="330"
                      y="168"
                      fill={isDark ? '#94A3B8' : '#475569'}
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      Encoder
                    </text>
                  </svg>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed">
                  Conceptual technical schematic illustrating balancing machine axis and encoder
                  integration. Official machine photographs will be published directly once supplied.
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Verified Manufacturing Scope Strip */}
          <div className="mt-10 pt-8 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCT_CATEGORIES.map((category) => (
              <div key={category.id} className="space-y-1.5">
                <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
                  {category.index}.
                </p>
                <p className="font-display font-semibold text-sm text-[var(--text-primary)] leading-snug">
                  {category.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
