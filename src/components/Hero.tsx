import { Display } from './Display';
import { Sea } from './Sea';

const CLOUD = 'M22 50h76a19 19 0 0 0 1-38 27 27 0 0 0-50-6 21 21 0 0 0-27 44z';

function Cloud({ style, depth }: { style: React.CSSProperties; depth: number }) {
  return (
    <svg className="cloud" data-depth={depth} style={style} viewBox="0 0 120 52" aria-hidden="true">
      <path fill="var(--card)" d={CLOUD} />
    </svg>
  );
}

export function StoreButtons() {
  return (
    <div className="store">
      <a className="btn" href="#join" data-magnet>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M11 18.5h2" /></svg>
        <span><small>Coming soon on the</small>App Store</span>
      </a>
      <a className="btn ghost" href="#join" data-magnet>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
        <span><small>Coming soon on</small>Google Play</span>
      </a>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" data-roam="hide" data-roam-anchor=".hero-art" data-roam-at="0.5,0.8">
      <div className="wrap">
        <div className="hero-copy">
          <div className="eyebrow">Your instant guide to calm</div>
          <Display as="h1" parts={['A soft place to ', ['land'], ', whenever you need one.']} />
          <p className="lede">Soothely helps you pause, find calm and take your next small step. One-minute resets, a gentle turtle guide called Sooth, and help that’s always two taps away.</p>
          <StoreButtons />
          <div className="hero-note"><i />Coming soon to iOS and Android</div>
        </div>
        <div className="hero-art">
          <div className="blob" data-depth=".06" style={{ inset: '2% 2% 16% 2%', background: 'radial-gradient(circle at 50% 50%,var(--accent-soft) 0%,transparent 66%)' }} />
          <Cloud style={{ left: 0, top: '10%', width: '28%' }} depth={0.35} />
          <Cloud style={{ right: 0, top: '26%', width: '19%' }} depth={0.55} />
          <div className="art-sea"><Sea config={{ base: 150, amp: 18, f: 2, speed: 0.8 }} ride /></div>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">Scroll<span /></div>
    </section>
  );
}
