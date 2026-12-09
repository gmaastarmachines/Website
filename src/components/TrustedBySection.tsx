import React, {useEffect, useRef, useState} from 'react';
import {MapPin} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {INDUSTRY_PARTNERS, type IndustryPartner} from '../data/partners';
import {
  computeScrollTimeScale,
  computeTrackRepeatCount,
  resolveCardStridePx,
} from '../utils/partnerCarousel';

gsap.registerPlugin(ScrollTrigger);

interface PartnerCardProps {
  partner: IndustryPartner;
  widthPx: number;
  isHiddenClone?: boolean;
}

const PartnerCard: React.FC<PartnerCardProps> = ({
  partner,
  widthPx,
  isHiddenClone = false,
}) => {
  return (
    <div
      style={{width: `${widthPx}px`}}
      data-partner-card={partner.id}
      className="group shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] hover:bg-[#172B4D] px-5 py-4 transition-[border-color,background-color] duration-200 select-none"
    >
      <div className="flex flex-col justify-center min-h-[3.25rem] opacity-90 group-hover:opacity-100 transition-opacity duration-200">
        <p className="font-display font-semibold text-sm sm:text-[15px] text-[var(--text-primary)] tracking-tight leading-snug">
          {partner.name}
        </p>
        <a
          href={partner.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isHiddenClone ? -1 : undefined}
          aria-label={`View ${partner.name} location (${partner.location}) on Google Maps`}
          className="group/loc inline-flex items-center gap-1.5 w-fit mt-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:underline underline-offset-4 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] rounded-sm"
        >
          <MapPin
            className="w-3.5 h-3.5 shrink-0 text-[var(--accent-text)] opacity-80 group-hover/loc:opacity-100 transition-opacity duration-200"
            aria-hidden="true"
          />
          <span>{partner.location}</span>
        </a>
      </div>
    </div>
  );
};

export const TrustedBySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);
  const isHoveredRef = useRef(false);

  const [stride, setStride] = useState(() =>
    resolveCardStridePx(typeof window !== 'undefined' ? window.innerWidth : 1440),
  );

  const repeatCount = computeTrackRepeatCount(
    INDUSTRY_PARTNERS.length,
    stride.cardWidthPx,
    stride.gapPx,
  );
  const repeatIndices = Array.from({length: repeatCount}, (_, idx) => idx);

  useEffect(() => {
    const handleResize = () => {
      setStride(resolveCardStridePx(window.innerWidth));
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Smooth ScrollTrigger reveal for centered heading and carousel container
      if (header && viewport) {
        gsap.from([header, viewport], {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        });
      }

      // Continuous GSAP horizontal marquee controlled by ScrollTrigger visibility & scroll velocity
      const marqueeTween = gsap.to(track, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });

      marqueeTweenRef.current = marqueeTween;

      let settleTween: gsap.core.Tween | null = null;

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => {
          if (!isHoveredRef.current) marqueeTween.play();
        },
        onEnterBack: () => {
          if (!isHoveredRef.current) marqueeTween.play();
        },
        onLeave: () => marqueeTween.pause(),
        onLeaveBack: () => marqueeTween.pause(),
        onUpdate: (self) => {
          if (isHoveredRef.current) return;
          const boostedScale = computeScrollTimeScale(self.getVelocity(), 1, 2.6);
          marqueeTween.timeScale(boostedScale);
          settleTween?.kill();
          settleTween = gsap.to(marqueeTween, {
            timeScale: 1,
            duration: 0.45,
            ease: 'power2.out',
            overwrite: true,
          });
        },
      });

      return () => {
        settleTween?.kill();
        marqueeTweenRef.current = null;
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    const tween = marqueeTweenRef.current;
    if (tween) {
      gsap.to(tween, {timeScale: 0, duration: 0.3, ease: 'power2.out', overwrite: true});
    }
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    const tween = marqueeTweenRef.current;
    if (tween) {
      tween.play();
      gsap.to(tween, {timeScale: 1, duration: 0.35, ease: 'power2.out', overwrite: true});
    }
  };

  return (
    <section
      ref={sectionRef}
      id="trusted-by"
      aria-labelledby="trusted-by-heading"
      className="py-14 lg:py-20 bg-[var(--surface-card-muted)] border-b border-[var(--border-subtle)] transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9">
        {/* Centered Section Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-sm font-medium text-[var(--accent-text)]">Trusted By</p>
          <h2
            id="trusted-by-heading"
            className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight headline-balance"
          >
            Our Industry Partners
          </h2>
        </div>

        {/* Responsive Edge-Faded Partner Carousel Driven by GSAP ScrollTrigger */}
        <div
          ref={viewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Our Industry Partners carousel"
          data-testid="trusted-by-carousel"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative overflow-hidden py-1"
        >
          {/* Left & Right Edge Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-[var(--surface-card-muted)] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-[var(--surface-card-muted)] to-transparent"
          />

          <div
            ref={trackRef}
            data-testid="trusted-by-track"
            className="flex w-max will-change-transform"
          >
            {/* Primary Track Half (First cycle accessible; additional repeat cycles hidden from screen readers) */}
            <div
              className="flex shrink-0"
              style={{gap: `${stride.gapPx}px`, paddingRight: `${stride.gapPx}px`}}
            >
              {repeatIndices.map((cycleIdx) => (
                <div
                  key={`primary-${cycleIdx}`}
                  aria-hidden={cycleIdx > 0 ? true : undefined}
                  className="flex shrink-0"
                  style={{gap: `${stride.gapPx}px`}}
                >
                  {INDUSTRY_PARTNERS.map((partner) => (
                    <PartnerCard
                      key={`${partner.id}-${cycleIdx}`}
                      partner={partner}
                      widthPx={stride.cardWidthPx}
                      isHiddenClone={cycleIdx > 0}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Seamless Loop Clone Half (Hidden from Screen Readers) */}
            <div
              aria-hidden="true"
              className="flex shrink-0"
              style={{gap: `${stride.gapPx}px`, paddingRight: `${stride.gapPx}px`}}
            >
              {repeatIndices.map((cycleIdx) => (
                <div
                  key={`clone-${cycleIdx}`}
                  className="flex shrink-0"
                  style={{gap: `${stride.gapPx}px`}}
                >
                  {INDUSTRY_PARTNERS.map((partner) => (
                    <PartnerCard
                      key={`${partner.id}-clone-${cycleIdx}`}
                      partner={partner}
                      widthPx={stride.cardWidthPx}
                      isHiddenClone
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
