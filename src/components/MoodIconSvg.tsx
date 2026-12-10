import type { MoodId } from '../data/moods';

interface MoodIconSvgProps {
  moodId: MoodId;
  className?: string;
}

export function MoodIconSvg({ moodId, className = 'w-12 h-12' }: MoodIconSvgProps) {
  switch (moodId) {
    case 'moyamoya':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          {/* Hand-drawn tangled scribble above head */}
          <path
            d="M21 19c2-4 7-4 8 0s-4 5-1 6c4 1 7-4 9-3s2 5-1 6c3 1 6-2 7-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Organic slightly tilted head & messy hair */}
          <path
            d="M20 39c0-7.5 5.2-12.5 12-12.5 7 0 12 4.8 12 12.2 0 7.2-5 12.8-12 12.8-6.8 0-12-5.2-12-12.5Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M21 35c2.5-3.5 6.5-4.5 10.5-3 3.5-1.5 8-.8 11.2 2.4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Half-lidded tired eyes & wavy mouth */}
          <path
            d="M26 40.5h3.8M34.2 40.5H38"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M28.5 46.2c1.5-.9 2.6.8 3.8 0 1.2-.8 2.2.7 3.2-.1"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'guttari':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          {/* Slumped head resting on desk surface */}
          <path
            d="M11 49h42"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Drooped shoulders / sleeve */}
          <path
            d="M15 49c2-6 7.5-9.5 16.5-9.5S46 43 48.5 49"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Head resting low */}
          <path
            d="M20.5 30.5c0-6.8 5-11.5 11.5-11.5s11.5 4.8 11.5 11.5c0 5.8-4.8 9.2-11.5 9.2s-11.5-3.4-11.5-9.2Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Closed heavy eyes */}
          <path
            d="M25.5 30.5c1.3 1.4 3 1.4 4.2 0M34.3 30.5c1.3 1.4 3 1.4 4.2 0"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Tiny sigh puff */}
          <path
            d="M46 25c2-.8 3.8 0 4.5 1.5M47.5 29c1.5-.3 2.5.4 2.8 1.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );

    case 'iraira':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          {/* Quick pen tension marks */}
          <path
            d="M16 18l4.5 3.2M48 18l-4.5 3.2M32 10.5l-.5 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Face outline */}
          <path
            d="M19.5 36.5c0-7.5 5.4-13 12.5-13s12.5 5.5 12.5 13c0 7.2-5.4 13-12.5 13s-12.5-5.8-12.5-13Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Knit brows & tight mouth */}
          <path
            d="M24.5 32.5l5 2.2M39.5 32.5l-5 2.2"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="27.2" cy="37.2" r="1.3" fill="currentColor" />
          <circle cx="36.8" cy="37.2" r="1.3" fill="currentColor" />
          <path
            d="M27.2 43.2c2.5-1.5 7.1-1.5 9.6 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'sowasowa':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          {/* Gentle jitter arcs */}
          <path
            d="M14.5 27c-1.8 3.2-1.8 7 0 10.2M49.5 27c1.8 3.2 1.8 7 0 10.2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Head */}
          <path
            d="M20 33c0-7.2 5.2-12.5 12-12.5S44 25.8 44 33s-5.2 12.5-12 12.5S20 40.2 20 33Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Darting slightly off-center eyes */}
          <circle cx="28.5" cy="31" r="1.4" fill="currentColor" />
          <circle cx="37.5" cy="31" r="1.4" fill="currentColor" />
          <path
            d="M27 38.2c1.4-1.2 2.6.6 4-.2 1.4-.8 2.4.8 3.8 0 1.2-.8 2 .4 2.8-.2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Fidgeting fingers hint */}
          <path
            d="M23 51.5c2-.8 4.2-.8 6.2 0M34.8 51.5c2-.8 4.2-.8 6.2 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );
  }
}
