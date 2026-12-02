import React from 'react';

export const BENEFIT_ICON_OPTIONS = [
  { key: 'strategic-chess', label: 'Strategic Chessboard' },
  { key: 'resilience-shield', label: 'Resilience Shield' },
  { key: 'focus-bullseye', label: 'Focus Bullseye' },
  { key: 'purpose-compass', label: 'Purpose Compass' },
  { key: 'growth-balance', label: 'Growth Balance' },
  { key: 'disruptive-gears', label: 'Disruptive Gears' }
];

const KEY_TO_INDEX = {
  'strategic-chess': 0,
  'resilience-shield': 1,
  'focus-bullseye': 2,
  'purpose-compass': 3,
  'growth-balance': 4,
  'disruptive-gears': 5
};

/** Renders a domain-specific HQX yellow & black isometric SVG illustration by key or index. */
export function renderBenefitIllustration(keyOrIndex, svgClass = 'w-28 h-24 sm:w-32 sm:h-28 mx-auto') {
  const index = typeof keyOrIndex === 'number'
    ? keyOrIndex % 6
    : (KEY_TO_INDEX[keyOrIndex] ?? 0);

  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 140 120" className={svgClass} fill="none" aria-hidden="true">
          <ellipse cx="70" cy="102" rx="46" ry="11" fill="#EAEAEA" />
          <path d="M24 72 L70 50 L116 72 L70 94 Z" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M24 72 L70 94 V101 L24 79 Z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M116 72 L70 94 V101 L116 79 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M47 61 L70 72 L47 83 L24 72 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M70 50 L93 61 L70 72 L47 61 Z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M93 61 L116 72 L93 83 L70 72 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M47 72 Q68 38 94 64" stroke="#0A0A0A" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" fill="none" />
          <path d="M89 65 L96 66 L94 59" stroke="#0A0A0A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="47" cy="72" rx="10" ry="4.5" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.4" />
          <path d="M38 69 C39 64 42 54 41 44 L53 44 C52 54 55 64 56 69 C56 72 52 74 47 74 C42 74 38 72 38 69 Z" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M47 44 L53 44 C52 54 55 64 56 69 C56 72 52 74 47 74 Z" fill="#0A0A0A" />
          <ellipse cx="47" cy="43" rx="9" ry="3.8" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.4" />
          <circle cx="47" cy="33" r="7" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.5" />
          <path d="M47 20 V26 M44 23 H50" stroke="#0A0A0A" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 140 120" className={svgClass} fill="none" aria-hidden="true">
          <ellipse cx="70" cy="103" rx="42" ry="10" fill="#EAEAEA" />
          <path d="M26 42 C20 56 23 72 32 82" stroke="#0A0A0A" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 3" />
          <path d="M114 42 C120 56 117 72 108 82" stroke="#0A0A0A" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 3" />
          <path d="M107 40 L118 28 M111 28 H118 V35" stroke="#0A0A0A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M74 20 L106 31 V59 C106 78 90 92 74 99 L68 97 V22 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M68 20 L36 31 V59 C36 78 51 92 68 99 C85 92 100 78 100 59 V31 Z" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M68 20 V99 C85 92 100 78 100 59 V31 Z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M68 33 L47 41 V58 C47 71 57 81 68 86 C79 81 89 71 89 58 V41 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M58 63 L68 51 L78 63" stroke="#FFCC00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M68 52 V73" stroke="#FFCC00" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 140 120" className={svgClass} fill="none" aria-hidden="true">
          <ellipse cx="64" cy="102" rx="40" ry="10" fill="#EAEAEA" />
          <ellipse cx="67" cy="60" rx="34" ry="38" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.5" />
          <ellipse cx="61" cy="60" rx="34" ry="38" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
          <ellipse cx="61" cy="60" rx="25" ry="28" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.35" />
          <ellipse cx="61" cy="60" rx="16" ry="18" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.35" />
          <ellipse cx="61" cy="60" rx="8" ry="9" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.4" />
          <circle cx="61" cy="60" r="2.6" fill="#0A0A0A" />
          <line x1="61" y1="60" x2="112" y2="25" stroke="#0A0A0A" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M100 33 L103 21 L113 18 L108 28 Z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M100 33 L112 37 L119 28 L108 28 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 140 120" className={svgClass} fill="none" aria-hidden="true">
          <ellipse cx="70" cy="102" rx="44" ry="11" fill="#EAEAEA" />
          <path d="M26 62 v10 c0 16 19.7 28 44 28 s44-12 44-28 V62" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.5" strokeLinejoin="round" />
          <ellipse cx="70" cy="62" rx="44" ry="26" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
          <ellipse cx="70" cy="62" rx="34" ry="20" fill="#FFF8D6" stroke="#0A0A0A" strokeWidth="1.25" />
          <path d="M70 43 v4 M70 77 v4 M38 62 h6 M96 62 h6" stroke="#0A0A0A" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M70 45 L77 62 L70 59 L63 62 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M70 79 L77 62 L70 59 L63 62 Z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.35" strokeLinejoin="round" />
          <circle cx="70" cy="61" r="3" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.4" />
          <path d="M70 13 L73.5 22 L83 25.5 L73.5 29 L70 38 L66.5 29 L57 25.5 L66.5 22 Z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 140 120" className={svgClass} fill="none" aria-hidden="true">
          <ellipse cx="70" cy="102" rx="44" ry="10" fill="#EAEAEA" />
          <path d="M46 92 L70 83 L94 92 L70 101 Z" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M46 92 V97 L70 105 V101 Z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M70 101 V105 L94 97 V92 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="70" y1="90" x2="70" y2="31" stroke="#0A0A0A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M70 34 C69 21 56 17 50 22 C54 31 63 35 70 34 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M70 34 C71 20 84 15 91 20 C87 30 78 35 70 34 Z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="30" y1="48" x2="110" y2="48" stroke="#0A0A0A" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="70" cy="48" r="3.5" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.4" />
          <path d="M30 48 L20 71 M30 48 L40 71" stroke="#0A0A0A" strokeWidth="1.25" />
          <path d="M16 71 C16 78 44 78 44 71 Z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
          <ellipse cx="30" cy="71" rx="14" ry="4" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.4" />
          <path d="M110 48 L100 71 M110 48 L120 71" stroke="#0A0A0A" strokeWidth="1.25" />
          <path d="M96 71 C96 78 124 78 124 71 Z" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
          <ellipse cx="110" cy="71" rx="14" ry="4" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 140 120" className={svgClass} fill="none" aria-hidden="true">
          <ellipse cx="70" cy="102" rx="44" ry="11" fill="#EAEAEA" />
          <g transform="translate(55 68)">
            <path
              d="M-5 -25 H5 L7 -19 A20 20 0 0 1 13 -16 L19 -19 L25 -13 L21 -7 A20 20 0 0 1 23 -1 L29 2 V10 L23 13 A20 20 0 0 1 18 19 L21 25 L14 29 L9 24 A20 20 0 0 1 2 25 L-1 31 H-9 L-11 25 A20 20 0 0 1 -17 21 L-23 24 L-28 17 L-24 12 A20 20 0 0 1 -25 5 L-31 2 V-6 L-25 -9 A20 20 0 0 1 -20 -16 L-23 -22 L-16 -27 L-11 -22 A20 20 0 0 1 -5 -25 Z"
              fill="#FFFFFF"
              stroke="#0A0A0A"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="2" r="10" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="1.4" />
            <circle cx="0" cy="2" r="4" fill="#FFCC00" />
          </g>
          <g transform="translate(96 52) scale(0.72)">
            <path
              d="M-5 -25 H5 L7 -19 A20 20 0 0 1 13 -16 L19 -19 L25 -13 L21 -7 A20 20 0 0 1 23 -1 L29 2 V10 L23 13 A20 20 0 0 1 18 19 L21 25 L14 29 L9 24 A20 20 0 0 1 2 25 L-1 31 H-9 L-11 25 A20 20 0 0 1 -17 21 L-23 24 L-28 17 L-24 12 A20 20 0 0 1 -25 5 L-31 2 V-6 L-25 -9 A20 20 0 0 1 -20 -16 L-23 -22 L-16 -27 L-11 -22 A20 20 0 0 1 -5 -25 Z"
              fill="#0A0A0A"
              stroke="#0A0A0A"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="2" r="9" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.6" />
          </g>
          <path
            d="M66 15 L52 38 H64 L59 54 L80 31 H67 Z"
            fill="#FFCC00"
            stroke="#0A0A0A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
