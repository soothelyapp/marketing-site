import Link from 'next/link';
import { Display } from './Display';
import { FEATURES, MARQUEE, PROMISES, HELPLINE, type PromiseIcon } from '@/content/home';

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{items.map((m, i) => <span className="marquee-item" key={i}>{m}</span>)}</div>
    </div>
  );
}

export function AppStrip({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  return (
    <section className="sec app-strip" aria-labelledby="app-strip-h">
      <div className="wrap app-strip-grid">
        <div className="app-strip-copy">
          <div className="sec-head">
            <div className="eyebrow">Inside the app</div>
            <Display as={headingAs} id="app-strip-h" className="display h2" parts={['Small tools for ', ['hard'], ' moments.']} />
          </div>
          <Link className="strip-link" href="/features">See inside the app</Link>
        </div>
        <div className="app-strip-phone">
          <div className="phone">
            <div className="screen">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP export of the app screen */}
              <img
                className="app-shot on"
                src="/app/07-home.webp"
                alt="Home screen in the Soothely app"
                width={600}
                height={1300}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// One phone stays in view while the copy scrolls beside it; the screen changes with the copy,
// the way the app moves between its own screens.
const SHOWN = FEATURES.slice(0, 4);
const MORE = FEATURES.slice(4);

export function Features({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  return (
    <section className="feats" id="features" aria-labelledby="feat-h" data-roam="walk" data-roam-anchor=".feats-phone" data-roam-at="0.92,0.96" data-roam-say="Walk with me. These are my favourite tools.">
      <div className="wrap">
        <div className="sec-head"><div className="eyebrow">Inside the app</div><Display as={headingAs} id="feat-h" className="display h2" parts={['Small tools for ', ['hard'], ' moments.']} /></div>
        <div className="feats-grid">
          <div className="feats-stage">
            <div className="feats-phone">
              <div className="feats-glow" aria-hidden="true" />
              <div className="phone"><div className="screen">
                {SHOWN.map((f, i) => (
                  // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP export of the app screen
                  <img key={f.title} className={`app-shot${i === 0 ? ' on' : ''}`} src={f.shot} alt={`${f.title} screen in the Soothely app`} width={600} height={1300} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
                ))}
              </div></div>
            </div>
          </div>
          <ol className="feats-list">
            {SHOWN.map((f, i) => (
              <li className={`feat${i === 0 ? ' on' : ''}`} key={f.title}>
                <div className="tag">{f.tag}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="feats-more">
          <div className="eyebrow">And also</div>
          <ul>
            {MORE.map((f) => (
              <li key={f.title} data-reveal><h3>{f.title}</h3><p>{f.text}</p></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export { Day } from './Day';

const ICONS: Record<PromiseIcon, React.ReactNode> = {
  guest: <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></svg>,
  guide: <svg viewBox="0 0 24 24"><path d="M12 3l1.9 5.2L19 9.6l-4.1 3.2 1.4 5.2L12 15l-4.3 3 1.4-5.2L5 9.6l5.1-1.4z" /></svg>,
  help: <svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" /></svg>,
  data: <svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>,
};

export function Promises({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  return (
    <section className="sec promises" id="safety" aria-labelledby="safe-h" data-roam="sit" data-roam-anchor=".help-pill" data-roam-at="0.5,0,0,4" data-roam-say="Help is always two taps away. You’re not alone.">
      <div className="wrap">
        <div className="sec-head"><div className="eyebrow">Our promises</div><Display as={headingAs} id="safe-h" className="display h2" parts={['What we’ll ', ['always'], ' do.']} /></div>
        <ul className="promise-grid" data-stagger>
          {PROMISES.map((p) => (
            <li className="promise" key={p.title}>
              <span className="promise-icon" aria-hidden="true">{ICONS[p.icon]}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <div className="promise-foot" data-reveal>
          <a className="help-pill" href={`tel:${HELPLINE.number}`}>{HELPLINE.name}: {HELPLINE.number}</a>
          <span>Free, 24/7 mental health helpline from the Government of India. In danger right now? Call <a href={`tel:${HELPLINE.emergency}`}>{HELPLINE.emergency}</a>.</span>
        </div>
      </div>
    </section>
  );
}
