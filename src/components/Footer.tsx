import React from 'react';
import {ExternalLink} from 'lucide-react';
import {COMPANY_PROFILE} from '../data/company';
import {BrandMark} from './BrandMark';
import {SocialLinksBar} from './SocialLinksBar';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--surface-footer)] text-[var(--text-secondary)] border-t border-[var(--border-subtle)] transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Official Address */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[var(--text-primary)] font-display font-bold text-lg tracking-tight"
            >
              <BrandMark className="w-7 h-7 shrink-0" />
              <span>{COMPANY_PROFILE.name}</span>
            </a>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
              Manufacturers of Dynamic Balancing Machines, Vertical Balancing Machines,
              Special-Purpose Balancing Machines, and Fully Touchscreen Encoder Technology Control
              Panels.
            </p>

            <address className="not-italic text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed pt-1">
              {COMPANY_PROFILE.officialAddress.full}
            </address>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[var(--text-primary)]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#top" className="hover:text-[var(--text-primary)] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[var(--text-primary)] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[var(--text-primary)] transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#control-panels"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  Control Panels
                </a>
              </li>
              <li>
                <a
                  href="#why-choose-us"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[var(--text-primary)] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-semibold text-sm text-[var(--text-primary)]">
              Direct Contact
            </h3>
            <div className="space-y-1.5 text-sm">
              <p className="text-[var(--text-primary)]">
                {COMPANY_PROFILE.contactPerson.name} · {COMPANY_PROFILE.contactPerson.role}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono tabular-nums text-xs sm:text-sm">
                {COMPANY_PROFILE.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="text-[var(--text-primary)] hover:text-[var(--accent-text)] hover:underline underline-offset-4"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
              <div className="pt-1">
                <a
                  href={COMPANY_PROFILE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--accent-text)] hover:underline"
                >
                  <span>View Location on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-2">
              <SocialLinksBar />
            </div>
          </div>
        </div>

        {/* Bottom Quiet Legal Row */}
        <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            © {year} {COMPANY_PROFILE.name}. All rights reserved.
          </p>
          <p>Rajkot, Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
};
