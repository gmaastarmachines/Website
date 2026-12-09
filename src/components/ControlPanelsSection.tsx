import React from 'react';
import {ArrowRight, Cpu, SlidersHorizontal} from 'lucide-react';
import {CONTROL_PANEL_VARIANTS} from '../data/catalog';

interface ControlPanelsSectionProps {
  onEnquireControlPanels: () => void;
  themeMode: 'light' | 'dark';
}

export const ControlPanelsSection: React.FC<ControlPanelsSectionProps> = ({
  onEnquireControlPanels,
  themeMode,
}) => {
  const isDark = themeMode === 'dark';

  return (
    <section
      id="control-panels"
      className="py-16 lg:py-24 bg-[var(--surface-alt)] text-[var(--text-primary)] border-b border-[var(--border-subtle)] transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[var(--accent-text)]">
                Technology &amp; Machine Controls
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight headline-balance">
                Fully Touchscreen Encoder Technology Control Panels
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Gmaastar Instruments – Machine Controls manufactures dedicated balancing machine
                control systems designed for compatibility across all types of balancing machines.
              </p>
            </div>

            {/* Verified Control Panel Lines */}
            <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-lg bg-[var(--surface-card)]">
              {CONTROL_PANEL_VARIANTS.map((variant) => (
                <div key={variant.id} className="p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display font-semibold text-base text-[var(--text-primary)]">
                      {variant.index}. {variant.name}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">{variant.scope}</p>
                  </div>
                  <Cpu
                    className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={onEnquireControlPanels}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
              >
                <span>Enquire About Control Panels</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Architectural Interface Schematic & Future Media Container */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)]">
                  <SlidersHorizontal
                    className="w-4 h-4 text-[var(--accent-text)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Touchscreen Encoder Panel Architecture</span>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] whitespace-nowrap shrink-0">
                  Diagram
                </span>
              </div>

              <div className="py-4 flex items-center justify-center rounded-md theme-pattern-surface border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] px-4">
                <svg
                  viewBox="0 0 460 250"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Architectural wireframe diagram of touchscreen balancing machine control panel with encoder feedback"
                >
                  <rect
                    x="18"
                    y="16"
                    width="424"
                    height="218"
                    rx="6"
                    stroke={isDark ? '#475569' : '#0B172A'}
                    strokeWidth="1.75"
                    fill={isDark ? '#081222' : '#FFFFFF'}
                  />
                  <rect
                    x="36"
                    y="34"
                    width="268"
                    height="182"
                    rx="4"
                    stroke={isDark ? '#334155' : '#94A3B8'}
                    strokeWidth="1.4"
                    fill={isDark ? '#0F2340' : '#F8FAFC'}
                  />

                  <rect
                    x="48"
                    y="46"
                    width="244"
                    height="24"
                    rx="2"
                    fill={isDark ? '#173157' : '#E2EDF7'}
                  />
                  <text
                    x="60"
                    y="62"
                    fill={isDark ? '#E2E8F0' : '#0B172A'}
                    fontSize="11"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    TOUCHSCREEN ENCODER INTERFACE
                  </text>

                  <rect
                    x="48"
                    y="80"
                    width="116"
                    height="92"
                    rx="2"
                    stroke={isDark ? '#1E3A5F' : '#CBD5E1'}
                    strokeWidth="1"
                    fill={isDark ? '#0B172A' : '#FFFFFF'}
                  />
                  <circle
                    cx="106"
                    cy="126"
                    r="32"
                    stroke={isDark ? '#38BDF8' : '#0066B3'}
                    strokeWidth="1.2"
                    strokeOpacity="0.65"
                  />
                  <circle
                    cx="106"
                    cy="126"
                    r="18"
                    stroke={isDark ? '#38BDF8' : '#0066B3'}
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    strokeOpacity="0.5"
                  />
                  <line
                    x1="70"
                    y1="126"
                    x2="142"
                    y2="126"
                    stroke={isDark ? '#334155' : '#CBD5E1'}
                    strokeWidth="1"
                  />
                  <line
                    x1="106"
                    y1="90"
                    x2="106"
                    y2="162"
                    stroke={isDark ? '#334155' : '#CBD5E1'}
                    strokeWidth="1"
                  />
                  <line x1="106" y1="126" x2="127" y2="106" stroke="#C8232C" strokeWidth="2" />
                  <circle cx="127" cy="106" r="3.5" fill="#C8232C" />

                  <rect
                    x="176"
                    y="80"
                    width="116"
                    height="92"
                    rx="2"
                    stroke={isDark ? '#1E3A5F' : '#CBD5E1'}
                    strokeWidth="1"
                    fill={isDark ? '#0B172A' : '#FFFFFF'}
                  />
                  <circle
                    cx="234"
                    cy="126"
                    r="32"
                    stroke={isDark ? '#38BDF8' : '#0066B3'}
                    strokeWidth="1.2"
                    strokeOpacity="0.65"
                  />
                  <circle
                    cx="234"
                    cy="126"
                    r="18"
                    stroke={isDark ? '#38BDF8' : '#0066B3'}
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    strokeOpacity="0.5"
                  />
                  <line
                    x1="198"
                    y1="126"
                    x2="270"
                    y2="126"
                    stroke={isDark ? '#334155' : '#CBD5E1'}
                    strokeWidth="1"
                  />
                  <line
                    x1="234"
                    y1="90"
                    x2="234"
                    y2="162"
                    stroke={isDark ? '#334155' : '#CBD5E1'}
                    strokeWidth="1"
                  />
                  <line x1="234" y1="126" x2="213" y2="145" stroke="#0066B3" strokeWidth="2" />
                  <circle cx="213" cy="145" r="3.5" fill={isDark ? '#38BDF8' : '#0066B3'} />

                  <rect x="48" y="182" width="76" height="22" rx="2" fill="#0066B3" />
                  <rect
                    x="132"
                    y="182"
                    width="76"
                    height="22"
                    rx="2"
                    fill={isDark ? '#1E3A5F' : '#DCE7F3'}
                  />
                  <rect
                    x="216"
                    y="182"
                    width="76"
                    height="22"
                    rx="2"
                    fill={isDark ? '#1E3A5F' : '#DCE7F3'}
                  />

                  <rect
                    x="322"
                    y="34"
                    width="102"
                    height="182"
                    rx="4"
                    stroke={isDark ? '#334155' : '#94A3B8'}
                    strokeWidth="1.4"
                    fill={isDark ? '#0B1930' : '#F8FAFC'}
                  />
                  <text
                    x="339"
                    y="58"
                    fill={isDark ? '#94A3B8' : '#475569'}
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    ENCODER BUS
                  </text>
                  <circle
                    cx="373"
                    cy="108"
                    r="24"
                    stroke={isDark ? '#38BDF8' : '#0066B3'}
                    strokeWidth="1.5"
                    fill={isDark ? '#081222' : '#FFFFFF'}
                  />
                  <circle cx="373" cy="108" r="8" fill="#0066B3" />
                  <line
                    x1="373"
                    y1="84"
                    x2="373"
                    y2="94"
                    stroke={isDark ? '#38BDF8' : '#0066B3'}
                    strokeWidth="1.5"
                  />
                  <line
                    x1="373"
                    y1="122"
                    x2="373"
                    y2="132"
                    stroke={isDark ? '#38BDF8' : '#0066B3'}
                    strokeWidth="1.5"
                  />
                  <line
                    x1="349"
                    y1="108"
                    x2="359"
                    y2="108"
                    stroke={isDark ? '#38BDF8' : '#0066B3'}
                    strokeWidth="1.5"
                  />
                  <line
                    x1="387"
                    y1="108"
                    x2="397"
                    y2="108"
                    stroke={isDark ? '#38BDF8' : '#0066B3'}
                    strokeWidth="1.5"
                  />

                  <circle
                    cx="373"
                    cy="176"
                    r="16"
                    stroke="#C8232C"
                    strokeWidth="2"
                    fill={isDark ? '#2A1219' : '#FEE2E2'}
                  />
                  <circle cx="373" cy="176" r="8" fill="#C8232C" />
                </svg>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Ready for Verified Control Panel Documentation
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  Actual photographs, interface demonstration videos, and verified electrical or
                  encoder specifications for Gmaastar control panels will replace this schematic
                  block once provided.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
