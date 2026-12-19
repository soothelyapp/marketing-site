import { SEA_H, SEA_W, seaPath, type SeaConfig } from '@/lib/sea';

type Props = {
  config: SeaConfig;
  /** Soothe floating on the crest (the app's swimming Soothe). */
  ride?: boolean;
  className?: string;
};

// Server-rendered sea; components/motion/SeaMotion.tsx slides it and floats Soothe.
export function Sea({ config, ride = false, className = '' }: Props) {
  const vb = `0 0 ${2 * SEA_W} ${SEA_H}`;
  return (
    <div className={`nb-sea ${className}`} data-sea data-base={config.base} data-amp={config.amp} data-f={config.f} data-speed={config.speed}>
      <svg className="sea-b" viewBox={vb} preserveAspectRatio="none" aria-hidden="true">
        <path className="s1" d={seaPath(config, 1)} />
        <path className="s2" d={seaPath(config, 0)} />
        <path className="sc" fill="none" strokeWidth={1.6} vectorEffect="non-scaling-stroke" d={seaPath(config, 0, true)} />
      </svg>
      {ride && (
        <div className="nb-ride">
          <span className="nb-ripple" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would rasterise it */}
          <img src="/brand/sooth-swim.svg" alt="Soothe the turtle, floating on calm water" width={1384} height={823} />
        </div>
      )}
      <svg className="sea-f" viewBox={vb} preserveAspectRatio="none" aria-hidden="true">
        <path className="s3" d={seaPath(config, 2)} />
      </svg>
    </div>
  );
}
