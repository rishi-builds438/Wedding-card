import React from 'react';

interface RoyalSideBackdropProps {
  variant?: 'royal' | 'parchment';
}

/**
 * Realistic Red & White floral & velvet drapery side backdrop shown outside the
 * central invitation cards on tablet/desktop ("side by side"), with realistic
 * shaded red roses, white jasmine/mogra garlands, and velvet curtain folds.
 */
const RealisticRoseCluster: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <g filter={`url(#${idPrefix}-shadow)`}>
    {/* Deep botanical leaves */}
    <path
      d="M52 72 C24 52 14 26 28 10 C48 24 58 48 52 72 Z"
      fill={`url(#${idPrefix}-leaf)`}
    />
    <path
      d="M78 66 C106 46 116 20 100 6 C82 22 72 44 78 66 Z"
      fill={`url(#${idPrefix}-leaf)`}
    />
    <path
      d="M36 98 C8 98 0 76 12 62 C32 68 42 82 36 98 Z"
      fill={`url(#${idPrefix}-leaf)`}
    />

    {/* Main Large Shaded Red Rose */}
    <g transform="translate(62, 68)">
      <circle cx="0" cy="0" r="27" fill={`url(#${idPrefix}-rose-outer)`} />
      <path d="M-24 -6 Q-12 -26 8 -22 Q24 -12 20 8 Q8 26 -14 20 Q-26 10 -24 -6 Z" fill={`url(#${idPrefix}-rose-mid)`} />
      <path d="M-16 -10 Q0 -20 14 -8 Q18 8 4 16 Q-12 16 -16 -10 Z" fill={`url(#${idPrefix}-rose-inner)`} />
      <path d="M-8 -6 Q2 -12 9 -2 Q10 8 -2 9 Q-10 6 -8 -6 Z" fill="#FFE0E5" fillOpacity="0.28" />
      <circle cx="0" cy="0" r="4.5" fill="#4A050D" />
    </g>

    {/* Lush Shaded White/Ivory Blossom (Left) */}
    <g transform="translate(26, 48)">
      <circle cx="0" cy="-10" r="9.5" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="10" cy="-2" r="9.5" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="6" cy="9" r="9.5" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="-6" cy="9" r="9.5" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="-10" cy="-2" r="9.5" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="0" cy="1" r="4.5" fill="#F2C864" />
      <circle cx="0" cy="1" r="2" fill="#9E5A14" />
    </g>

    {/* Shaded White/Ivory Blossom (Bottom Right) */}
    <g transform="translate(96, 88)">
      <circle cx="0" cy="-8" r="8" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="8" cy="-1" r="8" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="5" cy="8" r="8" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="-5" cy="8" r="8" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="-8" cy="-1" r="8" fill={`url(#${idPrefix}-white-petal)`} />
      <circle cx="0" cy="1" r="3.8" fill="#F2C864" />
    </g>

    {/* Small Crimson Rosebud */}
    <g transform="translate(98, 42)">
      <circle cx="0" cy="0" r="12" fill={`url(#${idPrefix}-rose-mid)`} />
      <path d="M-7 -3 Q0 -11 7 -3 Q6 6 -2 7 Q-8 4 -7 -3 Z" fill={`url(#${idPrefix}-rose-inner)`} />
    </g>
  </g>
);

const HangingMograStrand: React.FC<{
  x: number;
  length: number;
  idPrefix: string;
}> = ({ x, length, idPrefix }) => {
  const steps = Math.floor(length / 22);
  return (
    <g filter={`url(#${idPrefix}-shadow)`}>
      {/* Fine silk thread */}
      <line
        x1={x}
        y1="0"
        x2={x}
        y2={length + 14}
        stroke="rgba(255, 248, 240, 0.55)"
        strokeWidth="1.2"
      />
      {/* Alternating White Mogra (Jasmine) & Red Rosebud beads */}
      {Array.from({ length: steps }).map((_, idx) => {
        const cy = 18 + idx * 22;
        const isRed = idx % 4 === 3;
        return isRed ? (
          <g key={`bead-${x}-${idx}`}>
            <ellipse
              cx={x}
              cy={cy}
              rx="6.2"
              ry="7.8"
              fill={`url(#${idPrefix}-rose-mid)`}
            />
            <ellipse
              cx={x - 1.5}
              cy={cy - 2}
              rx="2.2"
              ry="3"
              fill="#FFBAC4"
              fillOpacity="0.35"
            />
          </g>
        ) : (
          <g key={`bead-${x}-${idx}`}>
            <circle cx={x} cy={cy} r="5.8" fill={`url(#${idPrefix}-white-petal)`} />
            <circle cx={x - 1.4} cy={cy - 1.4} r="1.8" fill="#FFFFFF" fillOpacity="0.85" />
          </g>
        );
      })}
      {/* Bottom Red Rose Tassel + White Pearl */}
      <g transform={`translate(${x}, ${length + 12})`}>
        <circle cx="0" cy="0" r="9.5" fill={`url(#${idPrefix}-rose-outer)`} />
        <circle cx="-2" cy="-2" r="4.5" fill={`url(#${idPrefix}-rose-inner)`} />
        <circle cx="0" cy="14" r="3.4" fill={`url(#${idPrefix}-white-petal)`} />
      </g>
    </g>
  );
};

const BackdropDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    <filter id={`${prefix}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="1" dy="4" stdDeviation="4" floodColor="#1E0206" floodOpacity="0.48" />
    </filter>
    <radialGradient id={`${prefix}-rose-outer`} cx="35%" cy="32%" r="70%">
      <stop offset="0%" stopColor="#E12D44" />
      <stop offset="55%" stopColor="#9B0F21" />
      <stop offset="100%" stopColor="#4A040C" />
    </radialGradient>
    <radialGradient id={`${prefix}-rose-mid`} cx="35%" cy="30%" r="68%">
      <stop offset="0%" stopColor="#F4495E" />
      <stop offset="60%" stopColor="#B31328" />
      <stop offset="100%" stopColor="#5C0711" />
    </radialGradient>
    <radialGradient id={`${prefix}-rose-inner`} cx="38%" cy="32%" r="65%">
      <stop offset="0%" stopColor="#FF7587" />
      <stop offset="65%" stopColor="#C4162C" />
      <stop offset="100%" stopColor="#6D0814" />
    </radialGradient>
    <radialGradient id={`${prefix}-white-petal`} cx="35%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="68%" stopColor="#F5EFE6" />
      <stop offset="100%" stopColor="#D6C9BA" />
    </radialGradient>
    <linearGradient id={`${prefix}-leaf`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#4B7B3F" />
      <stop offset="100%" stopColor="#1E3C19" />
    </linearGradient>
  </defs>
);

export const RoyalSideBackdrop: React.FC<RoyalSideBackdropProps> = ({
  variant = 'royal',
}) => {
  const isRoyal = variant === 'royal';
  const idPrefix = isRoyal ? 'royal-fl' : 'parch-fl';
  const leftPrefix = `${idPrefix}-l`;
  const rightPrefix = `${idPrefix}-r`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Realistic Velvet Curtain Pleats on Royal Backdrop or Soft Ivory Vignette */}
      {isRoyal ? (
        <>
          <div
            className="hidden md:block absolute inset-y-0 left-0 w-[26vw] max-w-[340px]"
            style={{
              background:
                'linear-gradient(90deg, rgba(44,4,9,0.92) 0%, rgba(108,14,27,0.82) 18%, rgba(62,7,14,0.88) 36%, rgba(118,16,30,0.68) 54%, rgba(74,9,17,0.45) 74%, transparent 100%)',
            }}
          />
          <div
            className="hidden md:block absolute inset-y-0 right-0 w-[26vw] max-w-[340px]"
            style={{
              background:
                'linear-gradient(270deg, rgba(44,4,9,0.92) 0%, rgba(108,14,27,0.82) 18%, rgba(62,7,14,0.88) 36%, rgba(118,16,30,0.68) 54%, rgba(74,9,17,0.45) 74%, transparent 100%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="hidden md:block absolute inset-y-0 left-0 w-[24vw] max-w-[300px]"
            style={{
              background:
                'linear-gradient(90deg, rgba(114,15,28,0.16) 0%, rgba(114,15,28,0.06) 55%, transparent 100%)',
            }}
          />
          <div
            className="hidden md:block absolute inset-y-0 right-0 w-[24vw] max-w-[300px]"
            style={{
              background:
                'linear-gradient(270deg, rgba(114,15,28,0.16) 0%, rgba(114,15,28,0.06) 55%, transparent 100%)',
            }}
          />
        </>
      )}

      {/* Subtle Red & White Damask Overlay */}
      <div className={`absolute inset-0 royal-jaali-overlay ${isRoyal ? 'opacity-70' : 'opacity-35'}`} />

      {/* LEFT SIDE REALISTIC RED & WHITE FLORAL GARLANDS + BOUQUET */}
      <div className="hidden md:block absolute inset-y-0 left-0 w-[24vw] max-w-[300px]">
        <svg viewBox="0 0 260 660" className="w-full h-full" fill="none" preserveAspectRatio="xMinYMin slice">
          <BackdropDefs prefix={leftPrefix} />

          {/* Hanging White Mogra & Red Rose Garlands */}
          <HangingMograStrand x={34} length={270} idPrefix={leftPrefix} />
          <HangingMograStrand x={78} length={195} idPrefix={leftPrefix} />
          <HangingMograStrand x={122} length={135} idPrefix={leftPrefix} />

          {/* Upper-Left Lush Red & White Rose Cluster */}
          <g transform="translate(8, 12)">
            <RealisticRoseCluster idPrefix={leftPrefix} />
          </g>

          {/* Lower-Left Lush Red & White Rose Cluster */}
          <g transform="translate(6, 510) scale(0.95)">
            <RealisticRoseCluster idPrefix={leftPrefix} />
          </g>
        </svg>
      </div>

      {/* RIGHT SIDE MIRRORED REALISTIC RED & WHITE FLORAL GARLANDS + BOUQUET */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-[24vw] max-w-[300px] scale-x-[-1]">
        <svg viewBox="0 0 260 660" className="w-full h-full" fill="none" preserveAspectRatio="xMinYMin slice">
          <BackdropDefs prefix={rightPrefix} />
          <HangingMograStrand x={34} length={270} idPrefix={rightPrefix} />
          <HangingMograStrand x={78} length={195} idPrefix={rightPrefix} />
          <HangingMograStrand x={122} length={135} idPrefix={rightPrefix} />

          <g transform="translate(8, 12)">
            <RealisticRoseCluster idPrefix={rightPrefix} />
          </g>
          <g transform="translate(6, 510) scale(0.95)">
            <RealisticRoseCluster idPrefix={rightPrefix} />
          </g>
        </svg>
      </div>
    </div>
  );
};
