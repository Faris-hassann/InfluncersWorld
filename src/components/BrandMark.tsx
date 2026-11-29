import type { SVGProps } from 'react';

/**
 * Monochrome speech-bubble `#•••` emblem extracted per brand guidelines
 * for dark backgrounds and compact icons without altering the full logo.
 */
export function SpeechBubbleMark({ className = 'w-6 h-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M11 8H37C40.3137 8 43 10.6863 43 14V31C43 34.3137 40.3137 37 37 37H19.5L11.5 43.5V37H11C7.68629 37 5 34.3137 5 31V14C5 10.6863 7.68629 8 11 8Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <text
        x="13"
        y="25.5"
        fill="currentColor"
        fontSize="13"
        fontWeight="800"
        fontFamily="Poppins, sans-serif"
      >
        #
      </text>
      <circle cx="25.5" cy="21.5" r="2.1" fill="currentColor" />
      <circle cx="31.5" cy="21.5" r="2.1" fill="currentColor" />
      <circle cx="37.5" cy="21.5" r="2.1" fill="currentColor" />
    </svg>
  );
}

/**
 * Renders the official Influencers Planet logo strictly on a clean pure-white badge
 * with minimum 48px height and clear-space padding matching brand guidelines.
 */
export function BrandLogoBadge({
  size = 'md',
  logoOnly = false,
}: {
  size?: 'md' | 'lg';
  logoOnly?: boolean;
}) {
  const dims = logoOnly
    ? size === 'lg'
      ? 'h-14 w-14 p-1.5 justify-center'
      : 'h-12 w-12 p-1 justify-center'
    : size === 'lg'
      ? 'h-14 px-3.5 py-1.5 gap-2.5'
      : 'h-12 px-2.5 py-1 gap-2.5';
  const imgDims = size === 'lg' ? 'h-11 w-11' : 'h-10 w-10';
  return (
    <span
      className={`inline-flex items-center rounded-full bg-white ${dims} shadow-sm ring-1 ring-black/5`}
    >
      <img
        src="/assets/crest.jpg"
        alt="Influencers Planet"
        width="48"
        height="48"
        className={`${imgDims} shrink-0 object-contain`}
      />
      {!logoOnly && (
        <span className="hidden pr-1 sm:flex flex-col leading-none text-left">
          <span className="text-[13px] font-bold tracking-tight text-charcoal font-display">
            Influencers <span className="text-gold-dark">Planet</span>
          </span>
          <span className="text-[10px] font-semibold tracking-wider text-neutral-500 uppercase mt-0.5">
            #••• Dr. Germien Amer
          </span>
        </span>
      )}
    </span>
  );
}
