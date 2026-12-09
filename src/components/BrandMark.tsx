import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({className = 'w-8 h-8'}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="20" cy="20" r="18" stroke="#0066B3" strokeWidth="2.5" fill="#FFFFFF" />
    <path
      d="M28.5 14.5C26.9 11.8 23.8 10 20.2 10C14.5 10 10 14.5 10 20C10 25.5 14.5 30 20.2 30C25.5 30 29.6 26.2 30 21H20.5V17.4H33.5C33.8 18.4 34 19.3 34 20.4C34 28.2 28.1 33.8 20.2 33.8C12.3 33.8 6.2 27.7 6.2 20C6.2 12.3 12.3 6.2 20.2 6.2C25.5 6.2 29.9 8.7 32.1 12.4L28.5 14.5Z"
      fill="#C8232C"
    />
  </svg>
);

interface SchematicProps {
  type: 'dynamic' | 'vertical' | 'special' | 'panel';
  className?: string;
  themeMode?: 'light' | 'dark';
}

export const CategorySchematic: React.FC<SchematicProps> = ({
  type,
  className = 'w-full h-36',
  themeMode = 'light',
}) => {
  const strokeMain = themeMode === 'dark' ? '#E2E8F0' : '#0B172A';
  const strokeSecondary = themeMode === 'dark' ? '#94A3B8' : '#1E3A5F';
  const fillBase = themeMode === 'dark' ? '#0F223D' : '#EFF4FA';
  const fillBody = themeMode === 'dark' ? '#132B4D' : '#FFFFFF';
  const fillAccent = themeMode === 'dark' ? '#1E3A5F' : '#DBEAFE';
  const accentBlue = themeMode === 'dark' ? '#38BDF8' : '#0066B3';

  if (type === 'dynamic') {
    return (
      <svg
        viewBox="0 0 320 132"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Schematic diagram of horizontal dynamic balancing rotor axis and dual support pedestals"
      >
        <rect x="28" y="102" width="264" height="12" rx="2" stroke={strokeSecondary} strokeWidth="1.5" fill={fillBase} />
        <path d="M74 102V64H90V102" stroke={strokeMain} strokeWidth="1.5" fill={fillBody} />
        <path d="M230 102V64H246V102" stroke={strokeMain} strokeWidth="1.5" fill={fillBody} />
        <line x1="20" y1="54" x2="300" y2="54" stroke={accentBlue} strokeWidth="1.2" strokeDasharray="5 4" />
        <rect x="64" y="48" width="192" height="12" rx="2" stroke={strokeMain} strokeWidth="1.5" fill={fillAccent} />
        <rect x="116" y="34" width="88" height="40" rx="3" stroke={strokeMain} strokeWidth="1.75" fill={fillBody} />
        <line x1="132" y1="22" x2="132" y2="86" stroke="#C8232C" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="188" y1="22" x2="188" y2="86" stroke="#C8232C" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="82" cy="64" r="4" stroke={accentBlue} strokeWidth="1.5" fill={fillBody} />
        <circle cx="238" cy="64" r="4" stroke={accentBlue} strokeWidth="1.5" fill={fillBody} />
        <path d="M266 40A16 16 0 0 1 266 68" stroke={accentBlue} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M263 65L266 69L270 65" stroke={accentBlue} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'vertical') {
    return (
      <svg
        viewBox="0 0 320 132"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Schematic diagram of vertical spindle balancing axis and rotary fixture"
      >
        <line x1="160" y1="12" x2="160" y2="122" stroke={accentBlue} strokeWidth="1.2" strokeDasharray="5 4" />
        <rect x="108" y="88" width="104" height="26" rx="2" stroke={strokeMain} strokeWidth="1.5" fill={fillBase} />
        <rect x="142" y="54" width="36" height="34" rx="2" stroke={strokeMain} strokeWidth="1.5" fill={fillBody} />
        <ellipse cx="160" cy="40" rx="58" ry="12" stroke={strokeMain} strokeWidth="1.75" fill={fillBody} />
        <ellipse cx="160" cy="40" rx="22" ry="5" stroke={accentBlue} strokeWidth="1.2" fill={fillBase} />
        <line x1="160" y1="40" x2="206" y2="35" stroke="#C8232C" strokeWidth="1.6" />
        <circle cx="206" cy="35" r="3" fill="#C8232C" />
        <path d="M126 18A46 10 0 0 1 194 18" stroke={accentBlue} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M190 15L195 18L190 21" stroke={accentBlue} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'special') {
    return (
      <svg
        viewBox="0 0 320 132"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Schematic diagram of custom multi-station special-purpose balancing machine layout"
      >
        <rect x="34" y="96" width="252" height="14" rx="2" stroke={strokeMain} strokeWidth="1.5" fill={fillBase} />
        <rect x="48" y="42" width="44" height="54" rx="2" stroke={strokeMain} strokeWidth="1.5" fill={fillBody} />
        <rect x="114" y="32" width="92" height="64" rx="2" stroke={accentBlue} strokeWidth="1.5" strokeDasharray="4 3" fill={fillBase} />
        <circle cx="160" cy="64" r="20" stroke={strokeMain} strokeWidth="1.75" fill={fillBody} />
        <circle cx="160" cy="64" r="6" stroke="#C8232C" strokeWidth="1.5" />
        <line x1="226" y1="64" x2="184" y2="64" stroke="#C8232C" strokeWidth="1.4" />
        <rect x="226" y="46" width="46" height="50" rx="2" stroke={strokeMain} strokeWidth="1.5" fill={fillBody} />
        <line x1="92" y1="64" x2="140" y2="64" stroke={accentBlue} strokeWidth="1.5" />
        <circle cx="249" cy="64" r="7" stroke={accentBlue} strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Schematic diagram of touchscreen encoder technology balancing control panel"
    >
      <rect x="46" y="18" width="228" height="96" rx="4" stroke={strokeMain} strokeWidth="1.75" fill={themeMode === 'dark' ? '#081222' : '#EFF4FA'} />
      <rect x="60" y="30" width="142" height="72" rx="2" stroke={strokeSecondary} strokeWidth="1.2" fill={fillBody} />
      <circle cx="102" cy="66" r="22" stroke={accentBlue} strokeWidth="1.1" strokeOpacity="0.65" />
      <circle cx="102" cy="66" r="12" stroke={accentBlue} strokeWidth="1" strokeOpacity="0.45" />
      <line x1="76" y1="66" x2="128" y2="66" stroke={strokeSecondary} strokeWidth="0.9" strokeOpacity="0.45" />
      <line x1="102" y1="40" x2="102" y2="92" stroke={strokeSecondary} strokeWidth="0.9" strokeOpacity="0.45" />
      <line x1="102" y1="66" x2="117" y2="52" stroke="#C8232C" strokeWidth="1.8" />
      <circle cx="117" cy="52" r="2.8" fill="#C8232C" />
      <rect x="142" y="42" width="46" height="12" rx="1.5" fill={fillAccent} />
      <rect x="142" y="60" width="46" height="12" rx="1.5" fill={fillAccent} />
      <rect x="142" y="78" width="46" height="12" rx="1.5" fill="#0066B3" />
      <rect x="214" y="30" width="46" height="72" rx="2" stroke={strokeSecondary} strokeWidth="1.2" fill={fillBody} />
      <circle cx="237" cy="54" r="12" stroke={strokeSecondary} strokeWidth="1.3" />
      <circle cx="237" cy="54" r="4" fill={accentBlue} />
      <rect x="223" y="78" width="28" height="10" rx="1.5" fill="#C8232C" />
    </svg>
  );
};
