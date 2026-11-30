import { useId } from 'react';

/** Monogram stroke: the S flows into the W in one line (paths only, no fonts). */
export const LOGO_MARK =
  'M11.5 39.5c1.4 2.4 3.9 3.8 6.6 3.8 3.7 0 6.3-2.3 6.3-5.6 0-3.6-2.6-5-6.2-6.2-3.2-1.1-5.9-2.4-5.9-5.6 0-2.9 2.4-5 5.6-5h11.6l4 22.3 4.7-15.3 4.7 15.3 4-22.3';

/** "SW_" ligature monogram on the indigo → violet → cyan tile. */
export default function Logo({ size = 34, title, className }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={`lg${id}`} x1="4" y1="2" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6366F1" />
          <stop offset=".52" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id={`lh${id}`} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#lg${id})`} />
      <rect width="64" height="64" rx="15" fill={`url(#lh${id})`} />
      <rect x=".75" y=".75" width="62.5" height="62.5" rx="14.25" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="1.5" />
      <path d={LOGO_MARK} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="47.5" y="44" width="8" height="3.6" rx="1.8" fill="#fff" fillOpacity=".85" />
    </svg>
  );
}
