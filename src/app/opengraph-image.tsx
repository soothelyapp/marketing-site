import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Share card for every page (WhatsApp, LinkedIn, X, iMessage...). Night sky, calm sea, Soothe, the tagline.
export const alt = "Soothely. Pause. Breathe. Restore. Your companion for life's difficult moments.";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const svg = await readFile(join(process.cwd(), 'public/brand/sooth.svg'));
  const soothe = `data:image/svg+xml;base64,${svg.toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'linear-gradient(180deg, #0B1220 0%, #16213A 62%, #1E2B48 100%)', padding: '56px 72px 132px', color: '#F7F1E5', fontFamily: 'sans-serif', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 40, fontWeight: 700 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the page */}
          <img src={soothe} width={92} height={53} alt="" />
          soothely
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 88, lineHeight: 1.02, letterSpacing: -2, display: 'flex', flexDirection: 'column' }}>
            <span>Pause. Breathe.</span>
            <span style={{ fontWeight: 700 }}>Restore.</span>
          </div>
          <div style={{ fontSize: 32, color: '#C2CCD9' }}>Your companion for life&apos;s difficult moments.</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 90, background: '#1B2742', borderTop: '2px solid rgba(247,241,229,0.25)', display: 'flex' }} />
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the page */}
        <img src={soothe} width={300} height={174} alt="" style={{ position: 'absolute', right: 90, bottom: 50 }} />
      </div>
    ),
    size,
  );
}
