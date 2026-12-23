/**
 * Small static pencil-style SVG marks used inside blog notes and the care note.
 * Decorative only (aria-hidden).
 */

export function LeafMark({ className }: { className?: string }) {
  return (
    <svg
      className={className ? `blog-leaf-mark ${className}` : 'blog-leaf-mark'}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="blog-mark-accent"
        d="M 7 22 C 6 12, 13 5, 22 6 C 23 15, 16 22, 7 22 Z"
      />
      <path
        d="M 6.5 22 C 6 12, 13 5.5, 22 6 C 22.5 15, 16 22, 6.5 22 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 5 24 C 9 19, 14 14, 19.5 8.5 M 11.5 17 L 10.5 12.5 M 14.5 14 L 18 14.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
    </svg>
  );
}

export function LighthouseMark({ className }: { className?: string }) {
  return (
    <svg
      className={className ? `blog-lh-mark ${className}` : 'blog-lh-mark'}
      viewBox="0 0 44 48"
      fill="none"
      aria-hidden="true"
    >
      <circle className="blog-mark-accent" cx="22" cy="12" r="5" />
      <path
        d="M 18 9 C 18.5 5.5, 25.5 5.5, 26 9 M 22 6 L 22 3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M 18 9 L 26 9 L 25.5 15.5 L 18.5 15.5 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M 15.5 16 L 28.5 16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M 17.5 16.5 L 14.5 39 M 26.5 16.5 L 29.5 39"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M 16.5 24 C 20 25.2, 24 25.2, 27.5 24 M 15.6 31 C 19.6 32.4, 24.4 32.4, 28.4 31"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M 8 40 C 12 37.5, 16.5 37.5, 19.5 38.5 C 22 37.2, 25 37.2, 27.5 38.5 C 30.5 37.5, 34 38, 36.5 40.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M 4 43.5 C 14 42, 30 45, 40 43.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
