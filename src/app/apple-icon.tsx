import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Home-screen icon for iPhone/iPad when someone saves the site.
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  const svg = await readFile(join(process.cwd(), 'public/brand/sooth.svg'));
  const soothe = `data:image/svg+xml;base64,${svg.toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F7F1E5' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the page */}
        <img src={soothe} width={140} height={81} alt="" />
      </div>
    ),
    size,
  );
}
