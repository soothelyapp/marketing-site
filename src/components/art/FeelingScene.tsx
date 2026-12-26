import type { FeelingId } from './FeelingMark';

// One drawn scene per feeling. The middle of each picture carries the idea, because a closed panel
// only shows a narrow strip of it. Every scene has a dark ground (y 350 and below) for the caption.
const INK = '#161E33';
const line = { stroke: INK, strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const SCENES: Record<FeelingId, React.ReactNode> = {
  // a tangle of thought that comes loose
  anxious: (
    <>
      <rect width="600" height="500" fill="#FFD7B8" />
      <circle cx="482" cy="104" r="42" fill="#FEA77A" />
      <path d="M0 350c120-34 220-26 320-6s190 16 280-14v170H0z" fill="#7C4029" />
      <path fill="none" {...line} d="M300 70c-60-34-116 30-80 82s130 34 132-24-86-84-124-36 14 118 74 108 92-86 46-118-122 6-104 66 104 62 122 8-34-112-92-92-62 100-10 124 118-20 104-74-80-66-108-30 8 84 48 76c50-10 40 50 96 40s70-40 150-30" />
    </>
  ),
  // rain, and a cloud that stays
  sad: (
    <>
      <rect width="600" height="500" fill="#A9BCD3" />
      <path fill="none" stroke="#46618A" strokeWidth="6" strokeLinecap="round" d="M196 196l-14 40M252 196l-14 40M308 196l-14 40M364 196l-14 40M420 196l-14 40M222 254l-12 34M278 254l-12 34M334 254l-12 34M390 254l-12 34" />
      <path d="M190 178h220a46 46 0 0 0 8-91 68 68 0 0 0-128-24 56 56 0 0 0-84 40 40 40 0 0 0-16 75z" fill="#F7F1E5" {...line} />
      <path d="M0 356c60-18 90-18 150 0s90 18 150 0 90-18 150 0 90 18 150 0v144H0z" fill="#34486A" />
    </>
  ),
  // pressure that has to go somewhere
  angry: (
    <>
      <rect width="600" height="500" fill="#F2A08C" />
      <path d="M300 14l18 52 46-32-8 56 56-6-36 44 50 26H174l50-26-36-44 56 6-8-56 46 32z" fill="#FFD7B8" {...line} />
      <path d="M70 372l172-226c12 16 26 18 38 6s26-10 38 2 26 8 40-8l172 226z" fill="#B4675F" {...line} />
      <path d="M262 160c4 34-14 46-4 78s26 14 28-10 12-26 22-4 0 62 18 62 12-46 14-74 12-36 8-56" fill="#FEA77A" {...line} />
      <path d="M0 350c130-22 230-16 320-4s200 6 280-10v164H0z" fill="#6E2B27" />
    </>
  ),
  // one wave on top of another
  overwhelmed: (
    <>
      <rect width="600" height="500" fill="#D6DFE8" />
      <path d="M0 330C90 320 130 230 178 158S330 36 424 78c56 26 60 92 14 106-34 10-58-20-36-40-60-8-84 60-62 116s90 90 260 80v60H0z" fill="#6F86A6" {...line} />
      <path fill="none" stroke="#D6DFE8" strokeWidth="6" strokeLinecap="round" d="M118 306c60-26 88-92 128-138M196 322c34-24 42-74 70-112M262 330c12-20 12-44 22-66" />
      <path d="M0 362c50-26 100-26 150 0s100 26 150 0 100-26 150 0 100 26 150 0v138H0z" fill="#2A3857" />
    </>
  ),
  // one small light a long way off
  lonely: (
    <>
      <rect width="600" height="500" fill="#3A3560" />
      <path d="M318 62a58 58 0 1 0 58 82 68 68 0 0 1-58-82z" fill="#F7F1E5" />
      <g fill="#F7F1E5"><circle cx="110" cy="92" r="3" /><circle cx="206" cy="186" r="2.500" /><circle cx="462" cy="70" r="3" /><circle cx="520" cy="196" r="2.500" /><circle cx="404" cy="232" r="2" /><circle cx="60" cy="230" r="2" /></g>
      <path d="M0 352h600v148H0z" fill="#161E33" />
      <path fill="none" stroke="#F7F1E5" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" d="M286 372h52M270 388h84M296 404h32" />
    </>
  ),
  // fog, and a signpost with nothing written on it
  unsure: (
    <>
      <rect width="600" height="500" fill="#E6E9EC" />
      <path d="M0 330l130-96 110 74 120-112 130 100 110-52v170H0z" fill="#C3CCD6" />
      <path d="M300 112v240" fill="none" {...line} strokeWidth="12" />
      <path d="M232 128h128l28 24-28 24H232z" fill="#FEA77A" {...line} />
      <path d="M368 198H250l-28 24 28 24h118z" fill="#F7F1E5" {...line} />
      <path fill="none" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" d="M40 268h150M408 292h150M70 318h90M440 246h90M210 306h50M340 278h40" />
      <path d="M0 352c120-20 210-14 310-2s200 4 290-12v162H0z" fill="#46526A" />
    </>
  ),
};

export function FeelingScene({ id }: { id: FeelingId }) {
  return (
    <svg className="fs" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {SCENES[id]}
    </svg>
  );
}
