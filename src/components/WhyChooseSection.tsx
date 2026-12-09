import React, {useEffect, useRef, useState} from 'react';
import {
  Building2,
  ClipboardList,
  Compass,
  Cpu,
  Factory,
  Wrench,
} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {
  WHY_CHOOSE_FEATURES,
  WHY_CHOOSE_SECTION_COPY,
  resolveWhyChooseCardShape,
  resolveWhyChooseGridColumns,
  type WhyChooseCardShape,
  type WhyChooseFeature,
  type WhyChooseIconKey,
} from '../data/whyChoose';

gsap.registerPlugin(ScrollTrigger);

const FeatureLineIcon: React.FC<{icon: WhyChooseIconKey}> = ({icon}) => {
  const iconClass =
    'w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5';
  switch (icon) {
    case 'engineering':
      return <Wrench className={iconClass} strokeWidth={1.65} aria-hidden="true" />;
    case 'technology':
      return <Cpu className={iconClass} strokeWidth={1.65} aria-hidden="true" />;
    case 'applications':
      return <Building2 className={iconClass} strokeWidth={1.65} aria-hidden="true" />;
    case 'vision':
      return <Compass className={iconClass} strokeWidth={1.65} aria-hidden="true" />;
    case 'capabilities':
      return <Factory className={iconClass} strokeWidth={1.65} aria-hidden="true" />;
    case 'requirements':
      return <ClipboardList className={iconClass} strokeWidth={1.65} aria-hidden="true" />;
  }
};

interface WhyChooseCardProps {
  feature: WhyChooseFeature;
  shape: WhyChooseCardShape;
}

const WhyChooseCard: React.FC<WhyChooseCardProps> = ({feature, shape}) => {
  const shapeClass = shape === 'cut-top' ? 'why-card-cut-top' : 'why-card-cut-bottom';

  return (
    <article
      data-why-choose-card={feature.id}
      data-card-shape={shape}
      className="group h-full transition-[transform,filter] duration-200 hover:-translate-y-1 hover:drop-shadow-[0_14px_26px_rgba(3,10,24,0.45)]"
    >
      {/* Contour-following 1px border shell */}
      <div
        className={`why-card-shell h-full bg-[var(--border-subtle)] group-hover:bg-[var(--border-strong)] ${shapeClass}`}
      >
        {/* Inner landscape card surface */}
        <div className="why-card-inner bg-[var(--surface-card)] group-hover:bg-[#172B4D] px-7 py-6 flex flex-col justify-between min-h-[214px]">
          {/* Header Row: Prominent Number (01–06) & Minimal Line Icon */}
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
            <span className="font-mono tabular-nums font-semibold text-2xl sm:text-[26px] tracking-tight text-[var(--accent-text)] leading-none">
              {feature.index}
            </span>
            <div className="w-9 h-9 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] group-hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--accent-text)] transition-colors duration-200 shrink-0">
              <FeatureLineIcon icon={feature.icon} />
            </div>
          </div>

          {/* Text-Led Heading & Factual Description */}
          <div className="pt-4 space-y-2 flex-1">
            <h3 className="font-display font-semibold text-lg text-[var(--text-primary)] tracking-tight leading-snug">
              {feature.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {feature.description}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export const WhyChooseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const [columns, setColumns] = useState<1 | 2 | 3>(() =>
    resolveWhyChooseGridColumns(typeof window !== 'undefined' ? window.innerWidth : 1440),
  );

  useEffect(() => {
    const handleResize = () => {
      setColumns(resolveWhyChooseGridColumns(window.innerWidth));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (header) {
        gsap.from(header, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        });
      }

      const cards = grid.querySelectorAll<HTMLElement>('[data-why-choose-card]');
      if (cards.length > 0) {
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 86%',
            once: true,
          },
        });
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="scroll-mt-20 py-16 lg:py-24 bg-[var(--surface-card-muted)] border-b border-[var(--border-subtle)] transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-2xl space-y-3">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[var(--accent-text)]">
            {WHY_CHOOSE_SECTION_COPY.eyebrow}
          </p>
          <h2
            id="why-choose-heading"
            className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight headline-balance"
          >
            {WHY_CHOOSE_SECTION_COPY.heading}
          </h2>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {WHY_CHOOSE_SECTION_COPY.subtitle}
          </p>
        </div>

        {/* Responsive Six Landscape Cards with Alternating Chamfered/Rounded Shapes */}
        <div
          ref={gridRef}
          data-testid="why-choose-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {WHY_CHOOSE_FEATURES.map((feature, idx) => (
            <WhyChooseCard
              key={feature.id}
              feature={feature}
              shape={resolveWhyChooseCardShape(idx, columns)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
