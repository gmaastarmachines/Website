import React from 'react';
import {Building2, Cpu, MapPin, Wrench} from 'lucide-react';
import {COMPANY_PROFILE} from '../data/company';

const MANUFACTURING_PILLARS = [
  {
    index: '01',
    title: 'Dynamic & Vertical Balancing Machines',
    description:
      'Dedicated manufacturing of dynamic balancing machines and vertical balancing machines built for industrial operation.',
    icon: Wrench,
  },
  {
    index: '02',
    title: 'Special-Purpose Balancing Machines',
    description:
      'Purpose-built industrial balancing machines engineered for specialised balancing requirements.',
    icon: Building2,
  },
  {
    index: '03',
    title: 'Encoder & Touchscreen Machine Controls',
    description:
      'In-house manufacturing of fully touchscreen encoder technology, computerised, micro with encoder, and digital control panels for all types of balancing machines.',
    icon: Cpu,
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-[var(--surface-alt)] border-b border-[var(--border-subtle)] transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-[var(--accent-text)]">About the Company</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight headline-balance">
                Focused Manufacturing in Balancing Machines &amp; Machine Controls
              </h2>
            </div>

            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {COMPANY_PROFILE.name} is an industrial manufacturing enterprise operating from
              R.K. Industrial Park in Rajkot, Gujarat, India. Our core focus spans the complete
              manufacturing of industrial balancing machines alongside dedicated machine control
              panels.
            </p>

            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              By integrating balancing machine manufacturing with touchscreen, computerised,
              micro-encoder, and digital control panel production under one roof, we serve
              industrial buyers requiring dependable mechanical and electronic machine solutions.
            </p>

            <div className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  <p className="font-semibold text-[var(--text-primary)]">
                    Manufacturing Facility
                  </p>
                  <p>{COMPANY_PROFILE.officialAddress.full}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)] pt-2">
                <span className="font-semibold text-[var(--text-primary)]">
                  Leadership Contact:
                </span>
                <span>
                  {COMPANY_PROFILE.contactPerson.name} · {COMPANY_PROFILE.contactPerson.role}
                </span>
              </div>
            </div>
          </div>

          {/* Right Capabilities Breakdown */}
          <div className="lg:col-span-7 divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-lg bg-[var(--surface-card)]">
            {MANUFACTURING_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.index} className="p-6 sm:p-8 flex items-start gap-5">
                  <div className="w-10 h-10 rounded-md bg-[var(--surface-card-muted)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--accent-text)]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                      {pillar.index}. {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
