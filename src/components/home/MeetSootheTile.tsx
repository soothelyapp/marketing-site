import { Sea } from '@/components/Sea';

// Rounded calm sea tile (reused on Home and About), with Soothe resting above the water.
export function MeetSootheTile() {
  return (
    <div className="sm-sea-tile">
      <div className="sm-tile-soothe">
        {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would rasterise it */}
        <img src="/brand/sooth-swim.svg" alt="Soothe, the Soothely turtle" width={1384} height={823} />
        <span className="sm-tile-shadow" aria-hidden="true" />
      </div>
      <Sea config={{ base: 185, amp: 14, f: 2, speed: 0.6 }} />
    </div>
  );
}
