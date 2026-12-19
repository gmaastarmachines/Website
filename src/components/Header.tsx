import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {
  NAV_SECTIONS,
  computeSectionScrollTarget,
  resolveActiveNavSection,
  type NavSectionId,
  type SectionGeometry,
} from '../utils/scrollSpy';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  onEnquireClick: () => void;
  initialSection?: NavSectionId | null;
  onActiveSectionChange?: (section: NavSectionId | null) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onEnquireClick,
  initialSection = null,
  onActiveSectionChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(initialSection);
  const topBarRef = useRef<HTMLDivElement | null>(null);
  const lockedSectionRef = useRef<NavSectionId | null>(initialSection);
  const lockTimerRef = useRef<number | null>(null);
  const pendingScrollRafRef = useRef<number | null>(null);

  const clearScrollLock = useCallback(() => {
    lockedSectionRef.current = null;
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
    if (pendingScrollRafRef.current !== null) {
      window.cancelAnimationFrame(pendingScrollRafRef.current);
      pendingScrollRafRef.current = null;
    }
  }, []);

  const syncActiveSectionFromScroll = useCallback(() => {
    if (lockedSectionRef.current) {
      return;
    }

    const headerHeight = topBarRef.current?.getBoundingClientRect().height ?? 64;
    const geometries: SectionGeometry[] = [];

    for (const section of NAV_SECTIONS) {
      const el = document.getElementById(section.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      geometries.push({
        id: section.id,
        top: rect.top + window.scrollY,
        height: rect.height,
      });
    }

    const nextActive = resolveActiveNavSection(
      geometries,
      window.scrollY,
      window.innerHeight,
      document.documentElement.scrollHeight,
      headerHeight,
    );

    setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
  }, []);

  useEffect(() => {
    onActiveSectionChange?.(activeSection);
  }, [activeSection, onActiveSectionChange]);

  useEffect(() => {
    if (initialSection) {
      lockedSectionRef.current = initialSection;
      lockTimerRef.current = window.setTimeout(() => {
        lockedSectionRef.current = null;
        lockTimerRef.current = null;
        syncActiveSectionFromScroll();
      }, 350);
    } else {
      syncActiveSectionFromScroll();
    }

    const sectionElements = NAV_SECTIONS.map((section) =>
      document.getElementById(section.id),
    ).filter((el): el is HTMLElement => el !== null);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && sectionElements.length > 0) {
      observer = new IntersectionObserver(
        () => {
          syncActiveSectionFromScroll();
        },
        {
          rootMargin: '-64px 0px -35% 0px',
          threshold: [0, 0.15, 0.4, 0.7, 1],
        },
      );

      for (const el of sectionElements) {
        observer.observe(el);
      }
    }

    let rafId: number | null = null;
    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        syncActiveSectionFromScroll();
      });
    };

    const handleUserManualScroll = () => {
      if (lockedSectionRef.current) {
        clearScrollLock();
        syncActiveSectionFromScroll();
      }
    };

    window.addEventListener('scroll', handleScrollOrResize, {passive: true});
    window.addEventListener('resize', handleScrollOrResize, {passive: true});
    window.addEventListener('wheel', handleUserManualScroll, {passive: true});
    window.addEventListener('touchmove', handleUserManualScroll, {passive: true});

    return () => {
      observer?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      clearScrollLock();
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('wheel', handleUserManualScroll);
      window.removeEventListener('touchmove', handleUserManualScroll);
    };
  }, [clearScrollLock, initialSection, syncActiveSectionFromScroll]);

  const scrollToNavSection = useCallback(
    (sectionId: NavSectionId) => {
      const targetEl = document.getElementById(sectionId);
      if (!targetEl) return;

      clearScrollLock();

      setActiveSection(sectionId);
      lockedSectionRef.current = sectionId;

      const performScroll = (attemptsRemaining: number) => {
        if (lockedSectionRef.current !== sectionId) {
          return;
        }
        const headerHeight = topBarRef.current?.getBoundingClientRect().height ?? 64;
        const sectionTop = targetEl.getBoundingClientRect().top + window.scrollY;
        const targetScrollY = computeSectionScrollTarget(sectionTop, headerHeight);

        window.history.replaceState(null, '', `#${sectionId}`);
        window.scrollTo({top: targetScrollY, behavior: 'smooth'});

        lockTimerRef.current = window.setTimeout(() => {
          if (lockedSectionRef.current !== sectionId) {
            return;
          }
          const currentHeaderHeight = topBarRef.current?.getBoundingClientRect().height ?? 64;
          const currentRectTop = targetEl.getBoundingClientRect().top;
          const maxScrollY = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight,
          );
          const nearBottom = window.scrollY >= maxScrollY - 8;

          if (
            attemptsRemaining > 0 &&
            !nearBottom &&
            Math.abs(currentRectTop - currentHeaderHeight) > 24
          ) {
            performScroll(attemptsRemaining - 1);
            return;
          }

          lockedSectionRef.current = null;
          lockTimerRef.current = null;
          syncActiveSectionFromScroll();
        }, 650);
      };

      performScroll(2);
    },
    [clearScrollLock, syncActiveSectionFromScroll],
  );

  const handleDesktopNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId,
  ) => {
    if (!document.getElementById(sectionId)) return;
    event.preventDefault();
    scrollToNavSection(sectionId);
  };

  const handleMobileNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId,
  ) => {
    if (!document.getElementById(sectionId)) return;
    event.preventDefault();
    clearScrollLock();
    setActiveSection(sectionId);
    lockedSectionRef.current = sectionId;
    setMobileMenuOpen(false);

    pendingScrollRafRef.current = window.requestAnimationFrame(() => {
      pendingScrollRafRef.current = window.requestAnimationFrame(() => {
        pendingScrollRafRef.current = null;
        scrollToNavSection(sectionId);
      });
    });
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    clearScrollLock();
    setMobileMenuOpen(false);
    setActiveSection(null);
    window.history.replaceState(null, '', '#top');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--surface-header)] backdrop-blur-sm border-b border-[var(--border-subtle)] transition-colors duration-150">
      <div
        ref={topBarRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8"
      >
        {/* Zone 1: Two-line Brand Wordmark */}
        <a
          href="#top"
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
        >
          <BrandMark className="w-8 h-8 shrink-0" />
          <span className="flex flex-col items-start text-left">
            <span className="text-[var(--text-primary)] font-display font-bold text-[18px] sm:text-[19px] leading-[1.1] tracking-[0.04em] uppercase whitespace-nowrap">
              GMAASTAR
            </span>
            <span className="text-[10.5px] sm:text-[11.5px] font-medium text-[var(--text-muted)] leading-[1.2] tracking-[0.01em] whitespace-nowrap mt-0.5">
              Instruments Machines Controls
            </span>
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
        >
          {NAV_SECTIONS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleDesktopNavClick(event, link.id)}
                aria-current={isActive ? 'location' : undefined}
                data-active={isActive ? 'true' : 'false'}
                className={`py-1 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)] ${
                  isActive
                    ? 'text-[var(--accent-text)] border-[var(--accent-text)]'
                    : 'text-[var(--text-secondary)] border-transparent hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEnquireClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            Send Enquiry
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden absolute inset-x-0 top-full border-t border-b border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-4 space-y-1 shadow-lg"
        >
          {NAV_SECTIONS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleMobileNavClick(event, link.id)}
                aria-current={isActive ? 'location' : undefined}
                data-active={isActive ? 'true' : 'false'}
                className={`block px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? 'bg-[var(--surface-alt)] text-[var(--accent-text)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-alt)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onEnquireClick();
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-md transition-colors cursor-pointer"
            >
              Send Enquiry
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
