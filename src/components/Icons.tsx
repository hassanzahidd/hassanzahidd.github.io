import React from 'react';

/**
 * Composite Android Head + UI/UX Bezier Curve Pen Node logo (#058A00)
 */
export const AndroidHeadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 92 116"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left & right antennae */}
    <line
      x1="27"
      y1="19"
      x2="18"
      y2="5"
      stroke="currentColor"
      strokeWidth="6.8"
      strokeLinecap="round"
    />
    <line
      x1="65"
      y1="19"
      x2="74"
      y2="5"
      stroke="currentColor"
      strokeWidth="6.8"
      strokeLinecap="round"
    />

    {/* Bold outlined Android head dome + flat horizontal base */}
    <path
      d="M7 55.5C7 32.5 24.5 14.5 46 14.5C67.5 14.5 85 32.5 85 55.5H7Z"
      stroke="currentColor"
      strokeWidth="7.4"
      strokeLinejoin="round"
    />

    {/* Eyes */}
    <circle cx="29" cy="39" r="3.8" fill="currentColor" />
    <circle cx="63" cy="39" r="3.8" fill="currentColor" />

    {/* Bezier tangent handle line */}
    <line
      x1="12"
      y1="69"
      x2="80"
      y2="69"
      stroke="currentColor"
      strokeWidth="4.4"
    />

    {/* Downward-arching symmetric Bezier curve */}
    <path
      d="M8.5 106C10.5 81 26.5 69 46 69C65.5 69 81.5 81 83.5 106"
      stroke="currentColor"
      strokeWidth="5.2"
      strokeLinecap="round"
    />

    {/* Center solid anchor square */}
    <rect x="40.5" y="63.5" width="11" height="11" fill="currentColor" />

    {/* Left & right tangent handle hollow squares */}
    <rect
      x="5"
      y="65.5"
      width="7"
      height="7"
      fill="#000000"
      stroke="currentColor"
      strokeWidth="2.2"
    />
    <rect
      x="80"
      y="65.5"
      width="7"
      height="7"
      fill="#000000"
      stroke="currentColor"
      strokeWidth="2.2"
    />

    {/* Bottom-left & bottom-right curve endpoint hollow squares */}
    <rect
      x="5"
      y="105.5"
      width="7"
      height="7"
      fill="#000000"
      stroke="currentColor"
      strokeWidth="2.2"
    />
    <rect
      x="80"
      y="105.5"
      width="7"
      height="7"
      fill="#000000"
      stroke="currentColor"
      strokeWidth="2.2"
    />
  </svg>
);

/**
 * Full-body pure white Android Bugdroid (#FFFFFF) centered on the Hero 4x4 Metro grid
 */
export const AndroidBugdroidIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 240 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Antennae */}
    <line
      x1="82"
      y1="30"
      x2="65"
      y2="6"
      stroke="#FFFFFF"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <line
      x1="158"
      y1="30"
      x2="175"
      y2="6"
      stroke="#FFFFFF"
      strokeWidth="6.5"
      strokeLinecap="round"
    />

    {/* Head dome */}
    <path
      d="M46 80C46 39.131 79.131 6 120 6C160.869 6 194 39.131 194 80H46Z"
      fill="#FFFFFF"
    />

    {/* Eyes */}
    <circle cx="91" cy="45" r="4.6" fill="#000000" />
    <circle cx="149" cy="45" r="4.6" fill="#000000" />

    {/* Left arm */}
    <rect x="6" y="92" width="31" height="106" rx="15.5" fill="#FFFFFF" />

    {/* Right arm */}
    <rect x="203" y="92" width="31" height="106" rx="15.5" fill="#FFFFFF" />

    {/* Torso */}
    <rect x="46" y="92" width="148" height="127" fill="#FFFFFF" />

    {/* Left leg */}
    <path
      d="M72 216H104V259C104 267.837 96.8366 275 88 275C79.1634 275 72 267.837 72 259V216Z"
      fill="#FFFFFF"
    />

    {/* Right leg */}
    <path
      d="M136 216H168V259C168 267.837 160.837 275 152 275C143.163 275 136 267.837 136 259V216Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const PaperPlaneIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M54 11L9 31L27.5 38L36 53.5L54 11Z"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinejoin="miter"
    />
    <path
      d="M27.5 38L44.5 21.5"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="square"
    />
  </svg>
);

export const BriefcaseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Top handle */}
    <path
      d="M25 22V14.5H39V22"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinejoin="miter"
    />
    {/* Briefcase body */}
    <rect
      x="11"
      y="22"
      width="42"
      height="29"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinejoin="miter"
    />
    {/* Front V-flap */}
    <path
      d="M11 30.5L32 39L53 30.5"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinejoin="miter"
    />
  </svg>
);

/**
 * Metro Handshake Illustration for the Get in Touch full-height right panel (#333333)
 * Full-bleed borderless black sleeves (#000000) reaching edge-to-edge, dark cuffs (#1F1F1F),
 * and clasped Metro green (#058A00) hands
 */
export const HandshakeIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 364 172"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left full-bleed tapered black suit sleeve (no outline, flush to left edge x=0) */}
    <path d="M0 16L96 44V126L0 154V16Z" fill="#000000" />
    {/* Left cuff (borderless) */}
    <path d="M96 43L107 46V124L96 127V43Z" fill="#1F1F1F" />

    {/* Right full-bleed tapered black suit sleeve (no outline, flush to right edge x=364) */}
    <path d="M364 16L268 44V126L364 154V16Z" fill="#000000" />
    {/* Right cuff (borderless) */}
    <path d="M268 43L257 46V124L268 127V43Z" fill="#1F1F1F" />

    {/* Clasped Metro green hands */}
    <path
      d="M110 47
         L140 59
         C148 53, 159 51, 168 55
         L180 61
         C189 54, 202 52, 212 57
         L224 61
         L254 47
         V122
         L228 112
         C225 117, 219 121, 213 121
         C210 126, 203 128, 197 125
         C194 130, 185 131, 180 126
         C174 129, 166 127, 163 121
         C156 121, 150 117, 147 111
         L110 122
         Z"
      fill="#058A00"
    />

    {/* Dark gray (#333333) interior clasp & finger separation strokes */}
    <path
      d="M180 66L158 84C152 89, 154 97, 162 97C165 97, 168 96, 171 94L194 80"
      stroke="#333333"
      strokeWidth="5.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="164"
      y1="107"
      x2="177"
      y2="119"
      stroke="#333333"
      strokeWidth="5.2"
      strokeLinecap="round"
    />
    <line
      x1="178"
      y1="102"
      x2="192"
      y2="116"
      stroke="#333333"
      strokeWidth="5.2"
      strokeLinecap="round"
    />
    <line
      x1="191"
      y1="97"
      x2="206"
      y2="111"
      stroke="#333333"
      strokeWidth="5.2"
      strokeLinecap="round"
    />
  </svg>
);

export const GlobeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="2.1" />
    <ellipse cx="18" cy="18" rx="6.5" ry="14" stroke="currentColor" strokeWidth="1.9" />
    <line x1="4.5" y1="13" x2="31.5" y2="13" stroke="currentColor" strokeWidth="1.9" />
    <line x1="4.5" y1="23" x2="31.5" y2="23" stroke="currentColor" strokeWidth="1.9" />
  </svg>
);

export const KotlinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 4H28L16 16L28 28H4V4Z" fill="currentColor" />
  </svg>
);

export const HierarchyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Top node */}
    <rect x="13" y="4" width="10" height="8" stroke="currentColor" strokeWidth="2.1" />
    {/* Connectors */}
    <path d="M18 12V18M9 18H27M9 18V23M27 18V23" stroke="currentColor" strokeWidth="2.1" />
    {/* Bottom two nodes */}
    <rect x="4" y="23" width="10" height="8" stroke="currentColor" strokeWidth="2.1" />
    <rect x="22" y="23" width="10" height="8" stroke="currentColor" strokeWidth="2.1" />
  </svg>
);

export const FigmaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Classic 5-piece Figma mark */}
    <path d="M10.5 3H16V11.5H10.5C8.15 11.5 6.25 9.6 6.25 7.25C6.25 4.9 8.15 3 10.5 3Z" fill="currentColor" />
    <path d="M16 3H21.5C23.85 3 25.75 4.9 25.75 7.25C25.75 9.6 23.85 11.5 21.5 11.5H16V3Z" fill="currentColor" />
    <path d="M10.5 11.5H16V20H10.5C8.15 20 6.25 18.1 6.25 15.75C6.25 13.4 8.15 11.5 10.5 11.5Z" fill="currentColor" />
    <circle cx="20.25" cy="15.75" r="4.25" fill="currentColor" />
    <path d="M10.5 20H16V24.25C16 26.6 14.1 28.5 11.75 28.5C9.4 28.5 7.5 26.6 7.5 24.25C7.5 21.9 8.85 20 10.5 20Z" fill="currentColor" />
  </svg>
);

export const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M18 4L6 8.8V17.4C6 24.8 11.1 30.8 18 33C24.9 30.8 30 24.8 30 17.4V8.8L18 4Z"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinejoin="miter"
    />
    <path
      d="M12.5 18L16.3 21.8L23.8 14.3"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

/**
 * Stacked 4-Certificate Metro Artwork for the Certifications page
 * Back-to-front sheets: #212121 -> #333333 -> #545454 -> #058A00 with white bars & seal ribbon
 */
export const CertificatesStackIllustration: React.FC<{
  className?: string;
  activeIndex?: number | null;
}> = ({ className, activeIndex = null }) => (
  <svg
    viewBox="0 0 264 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Back sheet 4 (darkest gray #212121) */}
    <rect
      x="4"
      y="34"
      width="226"
      height="302"
      fill="#212121"
      className={`cert-sheet cert-sheet--3 ${activeIndex === 3 ? 'is-highlighted' : ''}`}
    />
    {/* Sheet 3 (#333333) */}
    <rect
      x="14"
      y="24"
      width="226"
      height="302"
      fill="#333333"
      className={`cert-sheet cert-sheet--2 ${activeIndex === 2 ? 'is-highlighted' : ''}`}
    />
    {/* Sheet 2 (#545454) */}
    <rect
      x="24"
      y="14"
      width="226"
      height="302"
      fill="#545454"
      className={`cert-sheet cert-sheet--1 ${activeIndex === 1 ? 'is-highlighted' : ''}`}
    />

    {/* Front green certificate (#058A00) */}
    <g className={`cert-sheet cert-sheet--0 ${activeIndex === 0 ? 'is-highlighted' : ''}`}>
      <rect x="34" y="4" width="226" height="302" fill="#058A00" />

      {/* Top white headline bars (bar 2 slightly indented left, right-aligned with bar 1) */}
      <rect x="48" y="42" width="118" height="4.5" fill="#FFFFFF" />
      <rect x="66" y="51.5" width="100" height="3.2" fill="#FFFFFF" />

      {/* Middle white subtitle bars */}
      <rect x="48" y="77" width="84" height="3.5" fill="#FFFFFF" />
      <rect x="48" y="85.5" width="54" height="2.8" fill="#FFFFFF" />

      {/* Lower white hairline body lines */}
      <rect x="48" y="114" width="94" height="1.5" fill="#FFFFFF" />
      <rect x="48" y="122" width="118" height="1.5" fill="#FFFFFF" />

      {/* Bottom-right black two-tailed ribbon with crisp white outline */}
      <path
        d="M185 247L174 289L194 278L214 289L203 247Z"
        fill="#000000"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />

      {/* Circular white seal badge */}
      <circle
        cx="194"
        cy="239"
        r="20"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="1"
      />

      {/* Bold Metro green checkmark inside seal */}
      <path
        d="M185.5 239.5L191.2 245.2L203.5 233"
        stroke="#058A00"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

export const PlayStoreIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outlined Google Play triangle with internal facet lines */}
    <path
      d="M15 11L51 32L15 53V11Z"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinejoin="miter"
    />
    <path d="M15 11L39 39" stroke="currentColor" strokeWidth="2.8" />
    <path d="M15 53L39 25" stroke="currentColor" strokeWidth="2.8" />
  </svg>
);

export const CaseStudyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Vertical sharp-cornered Metro document icon */}
    <rect
      x="15"
      y="9"
      width="34"
      height="46"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinejoin="miter"
    />
    <line x1="22" y1="20" x2="42" y2="20" stroke="currentColor" strokeWidth="3" />
    <line x1="22" y1="29" x2="42" y2="29" stroke="currentColor" strokeWidth="3" />
    <line x1="22" y1="38" x2="36" y2="38" stroke="currentColor" strokeWidth="3" />
    <line x1="22" y1="46" x2="31" y2="46" stroke="currentColor" strokeWidth="3" />
  </svg>
);

/**
 * Orbit by AnnTac — official square app tile logo
 */
export const OrbitAppTile: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`project-app-tile project-app-tile--orbit ${className ?? ''}`}>
    <img
      src="/assets/orbit/logo.jpg"
      alt="Orbit by AnnTac logo"
      className="project-app-tile__img"
      draggable={false}
    />
  </div>
);

/**
 * My AnnTac — official square app tile logo
 */
export const MyAnnTacAppTile: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`project-app-tile project-app-tile--anntac ${className ?? ''}`}>
    <img
      src="/assets/anntac/logo.jpg"
      alt="My AnnTac logo"
      className="project-app-tile__img"
      draggable={false}
    />
  </div>
);
