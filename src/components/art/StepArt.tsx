import { FeelingMark } from './FeelingMark';

// Drawings for the three "How it works" steps. Decorative: the step text says the same thing.
export function StepArt({ step }: { step: number }) {
  if (step === 0)
    return (
      <div className="sa sa-choose" aria-hidden="true">
        <span><FeelingMark id="sad" /></span>
        <span className="is-on"><FeelingMark id="anxious" /></span>
        <span><FeelingMark id="lonely" /></span>
      </div>
    );
  if (step === 1)
    return (
      <div className="sa sa-play" aria-hidden="true">
        <svg viewBox="0 0 240 150" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path className="sa-line" d="M62 92V78a58 58 0 0 1 116 0v14" strokeWidth="5" />
          <rect className="sa-pad" x="48" y="84" width="28" height="46" rx="13" />
          <rect className="sa-pad" x="164" y="84" width="28" height="46" rx="13" />
          <path className="sa-voice" d="M96 100v14M108 90v34M120 80v54M132 90v34M144 100v14" strokeWidth="5" />
        </svg>
      </div>
    );
  return (
    <div className="sa sa-follow" aria-hidden="true">
      <div className="sa-trail">
      <svg viewBox="0 0 240 150" fill="none" strokeLinecap="round">
        <path className="sa-path" d="M16 118c34 14 52-34 84-30s30 34 62 22 26-60 58-66" strokeWidth="4" strokeDasharray="1 12" />
        <circle className="sa-goal" cx="214" cy="38" r="15" />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would rasterise it */}
      <img src="/brand/sooth-swim.svg" alt="" width={1384} height={823} loading="lazy" />
      </div>
    </div>
  );
}
