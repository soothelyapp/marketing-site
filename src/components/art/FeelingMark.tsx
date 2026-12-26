// Six small drawings, one per feeling: a knot, rain, a burst, piled-up waves, one star, fog.
export type FeelingId = 'anxious' | 'sad' | 'angry' | 'overwhelmed' | 'lonely' | 'unsure';

const MARKS: Record<FeelingId, React.ReactNode> = {
  anxious: <path d="M14 34c-4-12 10-22 20-16s6 22-6 22-16-14-4-20 24 4 20 16-20 14-26 4 6-22 18-18 12 18 2 22" />,
  sad: (
    <>
      <path d="M18 34h28a9 9 0 0 0 1-18 13 13 0 0 0-24-3 11 11 0 0 0-5 21z" />
      <path d="M22 42l-3 7M33 42l-3 7M44 42l-3 7" />
    </>
  ),
  angry: <path d="M32 6l5 13 11-8-3 14 14 1-11 9 8 12-14-3 0 14-10-10-10 10 0-14-14 3 8-12-11-9 14-1-3-14 11 8z" />,
  overwhelmed: <path d="M7 22c6-8 11-8 17 0s11 8 17 0 11-8 17 0M7 34c6-8 11-8 17 0s11 8 17 0 11-8 17 0M7 46c6-8 11-8 17 0s11 8 17 0 11-8 17 0" />,
  lonely: (
    <>
      <path d="M7 48c9-5 17-5 25 0s16 5 25 0" />
      <path d="M36 12l2.6 6.4L45 21l-6.4 2.6L36 30l-2.6-6.4L27 21l6.4-2.6z" />
    </>
  ),
  unsure: <path d="M10 20h30M48 20h6M16 32h6M30 32h24M10 44h22M40 44h10" />,
};

export function FeelingMark({ id }: { id: FeelingId }) {
  return (
    <svg className="fl-mark" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {MARKS[id]}
    </svg>
  );
}
