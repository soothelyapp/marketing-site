// The app's sea (soothely/src/components/Sea.js): three layers of one wave function, drawn two
// widths wide so sliding by one width loops without a seam. Shared by the server (paths) and the
// client (Soothe rides the crest).
export const SEA_W = 1440;
export const SEA_H = 360;
const LAYERS: [number, number, number][] = [[0, 0, 1], [-16, 1.3, 0.5], [24, 2.4, 0.45]]; // [base offset, phase, amp factor]

export type SeaConfig = { base: number; amp: number; f: number; speed: number };

export function seaY(x: number, c: Pick<SeaConfig, 'base' | 'amp' | 'f'>, k = 0) {
  const [o, ph, a] = LAYERS[k];
  const w = (Math.PI * 2 * x) / SEA_W;
  return c.base + o + c.amp * a * Math.sin(w * c.f + ph) + c.amp * a * 0.3 * Math.sin(w * c.f * 2 + ph * 2);
}

export function seaPath(c: SeaConfig, k: number, line = false) {
  let d = line ? '' : `M0 ${SEA_H * 1.4} `;
  for (let x = 0; x <= 2 * SEA_W; x += 12) d += `${line && !x ? 'M' : 'L'}${x} ${seaY(x, c, k).toFixed(1)} `;
  return line ? d : `${d}L${2 * SEA_W} ${SEA_H * 1.4}Z`;
}

// Small single-line wave path built from the same seaY curve, for nav indicators.
export function seaWavePath(width = 100, height = 6, cycles = 2) {
  const mid = height / 2;
  const amp = (height - 2.6) / 2.6;
  const cfg = { base: mid, amp, f: cycles };
  const steps = Math.max(16, Math.round(width / 3));
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = t * width;
    const y = seaY(t * SEA_W, cfg, 0);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(2)}`);
  }
  return pts.join(' ');
}
