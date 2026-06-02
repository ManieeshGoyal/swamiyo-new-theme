import React from "react";

// Subtle SVG mandala / lotus ornament used as decorative dividers and watermarks.
export const MandalaOrnament = ({ className = "", size = 64 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke="currentColor" strokeWidth="0.7" fill="none">
      <circle cx="50" cy="50" r="6" />
      <circle cx="50" cy="50" r="14" />
      <circle cx="50" cy="50" r="26" strokeDasharray="2 2" />
      <circle cx="50" cy="50" r="40" strokeDasharray="1 3" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 50 + Math.cos(angle) * 14;
        const y1 = 50 + Math.sin(angle) * 14;
        const x2 = 50 + Math.cos(angle) * 26;
        const y2 = 50 + Math.sin(angle) * 26;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const cx = 50 + Math.cos(angle) * 32;
        const cy = 50 + Math.sin(angle) * 32;
        return <circle key={`p-${i}`} cx={cx} cy={cy} r="2" fill="currentColor" />;
      })}
    </g>
  </svg>
);

export const OmSymbol = ({ className = "", size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <text
      x="50%"
      y="58%"
      textAnchor="middle"
      fontFamily="Noto Serif Devanagari, serif"
      fontSize="44"
      fill="currentColor"
    >
      ॐ
    </text>
  </svg>
);

export const SacredDivider = ({ className = "" }) => (
  <div className={`sacred-divider ${className}`} aria-hidden="true">
    <OmSymbol size={24} />
  </div>
);
