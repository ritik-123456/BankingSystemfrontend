import { useId } from 'react';

export function BrandLogo({ compact = false }) {
  const gradId = useId();
  const size = compact ? 26 : 32;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className="brand-lv-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="52%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>

      {/* Thick Flowing Cursive L */}
      <path
        d="M 118 112 C 154 78, 194 94, 174 166 C 154 244, 118 324, 90 368 C 72 394, 96 412, 142 396 C 186 380, 218 364, 246 352"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="52"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Thick Flowing Cursive V */}
      <path
        d="M 248 168 C 266 144, 278 184, 280 236 C 284 298, 290 356, 304 378 C 320 402, 356 328, 396 216 C 412 172, 434 142, 456 154"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="52"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
