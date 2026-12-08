import React from 'react';

export const TempleArchTop: React.FC<{ className?: string; tone?: 'gold' | 'maroon' }> = ({
  className = '',
  tone = 'gold',
}) => {
  const stroke = tone === 'gold' ? '#C9973A' : '#5E121D';
  const fillLight = tone === 'gold' ? '#F3DCA1' : '#9E3342';
  return (
    <svg
      viewBox="0 0 420 110"
      className={`w-full h-auto ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Kalash & Shikhara crest */}
      <path
        d="M210 6 L216 18 L204 18 Z"
        fill={stroke}
      />
      <circle cx="210" cy="22" r="4" fill={fillLight} stroke={stroke} strokeWidth="1.4" />
      <path
        d="M175 46 C188 34, 198 28, 210 26 C222 28, 232 34, 245 46"
        stroke={stroke}
        strokeWidth="1.8"
      />
      {/* Scalloped Mughal/Temple Arch */}
      <path
        d="M14 104 L14 78 Q38 78 52 62 Q74 74 96 54 Q122 68 150 48 Q180 62 210 38 Q240 62 270 48 Q298 68 324 54 Q346 74 368 62 Q382 78 406 78 L406 104"
        stroke={stroke}
        strokeWidth="2.2"
        fill="none"
      />
      <path
        d="M24 104 L24 84 Q46 84 58 70 Q78 80 98 64 Q124 76 152 58 Q182 70 210 48 Q238 70 268 58 Q296 76 322 64 Q342 80 362 70 Q374 84 396 84 L396 104"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.65"
        fill="none"
      />
      {/* Hanging Temple Bells & Toran Beads */}
      {[72, 132, 210, 288, 348].map((x, idx) => {
        const drop = idx === 2 ? 22 : idx === 1 || idx === 3 ? 16 : 12;
        const baseY = idx === 2 ? 44 : idx === 1 || idx === 3 ? 58 : 66;
        return (
          <g key={x}>
            <line
              x1={x}
              y1={baseY}
              x2={x}
              y2={baseY + drop}
              stroke={stroke}
              strokeWidth="1.2"
            />
            <path
              d={`M${x - 5} ${baseY + drop + 8} Q${x} ${baseY + drop} ${x + 5} ${baseY + drop + 8} Z`}
              fill={fillLight}
              stroke={stroke}
              strokeWidth="1.1"
            />
            <circle cx={x} cy={baseY + drop + 10} r="1.8" fill={stroke} />
          </g>
        );
      })}
      {/* Side marigold/lotus rosettes */}
      {[42, 378].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="56" r="8" fill={fillLight} stroke={stroke} strokeWidth="1.2" />
          <circle cx={cx} cy="56" r="3" fill={stroke} />
        </g>
      ))}
    </svg>
  );
};

export const LotusDivider: React.FC<{ className?: string; tone?: 'gold' | 'maroon' | 'ivory' }> = ({
  className = '',
  tone = 'gold',
}) => {
  const stroke = tone === 'ivory' ? '#E7C675' : tone === 'maroon' ? '#741926' : '#C9973A';
  const accent = tone === 'ivory' ? '#FBF6EB' : tone === 'maroon' ? '#C9973A' : '#E7C675';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 max-w-[96px]" style={{ background: `linear-gradient(90deg, transparent, ${stroke})` }} />
      <svg viewBox="0 0 64 28" className="w-14 h-7 shrink-0" fill="none">
        <path
          d="M32 3 C36 10, 38 17, 32 24 C26 17, 28 10, 32 3 Z"
          fill={accent}
          stroke={stroke}
          strokeWidth="1.3"
        />
        <path
          d="M32 23 C25 21, 18 15, 16 9 C22 10, 28 15, 32 23 Z"
          fill={accent}
          fillOpacity="0.7"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M32 23 C39 21, 46 15, 48 9 C42 10, 36 15, 32 23 Z"
          fill={accent}
          fillOpacity="0.7"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <circle cx="10" cy="18" r="2" fill={stroke} />
        <circle cx="54" cy="18" r="2" fill={stroke} />
      </svg>
      <div className="h-[1px] flex-1 max-w-[96px]" style={{ background: `linear-gradient(90deg, ${stroke}, transparent)` }} />
    </div>
  );
};

export const TempleSilhouetteFooter: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 600 120"
    className={`w-full h-auto ${className}`}
    fill="none"
    aria-hidden="true"
  >
    {/* Subtle golden temple shikhara skyline at bottom of RSVP / Hashtag */}
    <path
      d="M0 118 L600 118"
      stroke="#E7C675"
      strokeWidth="1.5"
      strokeOpacity="0.65"
    />
    {/* Left pavilion */}
    <path
      d="M65 118 L65 78 L80 60 L95 78 L95 118 M55 86 L105 86"
      stroke="#E7C675"
      strokeWidth="1.3"
      strokeOpacity="0.5"
    />
    {/* Center grand shikhara */}
    <path
      d="M235 118 L235 74 Q260 54 300 22 Q340 54 365 74 L365 118"
      stroke="#E7C675"
      strokeWidth="1.6"
      fill="rgba(231,198,117,0.08)"
    />
    <path d="M300 8 L300 22 M294 14 L306 14" stroke="#E7C675" strokeWidth="1.4" />
    {/* Inner mandap arch */}
    <path
      d="M268 118 L268 90 Q300 72 332 90 L332 118"
      stroke="#E7C675"
      strokeWidth="1.3"
      strokeOpacity="0.7"
    />
    {/* Secondary domes */}
    <path
      d="M175 118 L175 84 Q195 66 215 84 L215 118 M385 118 L385 84 Q405 66 425 84 L425 118"
      stroke="#E7C675"
      strokeWidth="1.3"
      strokeOpacity="0.55"
    />
    {/* Right pavilion */}
    <path
      d="M505 118 L505 78 L520 60 L535 78 L535 118 M495 86 L545 86"
      stroke="#E7C675"
      strokeWidth="1.3"
      strokeOpacity="0.5"
    />
  </svg>
);

export const CornerFiligree: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  color?: string;
}> = ({ position, color = '#C9973A' }) => {
  const rotateMap = {
    tl: 'rotate(0)',
    tr: 'rotate(90)',
    br: 'rotate(180)',
    bl: 'rotate(270)',
  };
  const posClass = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5',
    bl: 'bottom-2.5 left-2.5',
    br: 'bottom-2.5 right-2.5',
  }[position];

  return (
    <svg
      viewBox="0 0 44 44"
      className={`pointer-events-none absolute w-8 h-8 md:w-10 md:h-10 ${posClass}`}
      fill="none"
      aria-hidden="true"
    >
      <g transform={`${rotateMap[position]} translate(0, 0)`} style={{ transformOrigin: '22px 22px' }}>
        <path d="M4 34 L4 8 Q4 4 8 4 L34 4" stroke={color} strokeWidth="1.6" />
        <path d="M9 26 L9 11 Q9 9 11 9 L26 9" stroke={color} strokeWidth="1" strokeOpacity="0.6" />
        <circle cx="9" cy="9" r="2.2" fill={color} />
      </g>
    </svg>
  );
};
