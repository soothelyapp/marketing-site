import { Display } from './Display';
import { FEATURES, MARQUEE, MOMENTS, PROMISES, HELPLINE } from '@/content/home';

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{items.map((m, i) => <span className="marquee-item" key={i}>{m}</span>)}</div>
    </div>
  );
}

// Pinned and scrubbed by the motion layer: in for four, hold for two, out for six.
export function Breathe() {
  return (
    <section className="breathe" id="breathe" aria-label="Breathe with us" data-roam="breathe" data-roam-anchor=".b-steps" data-roam-at="0.5,0,0,-10" data-roam-face="-1" data-roam-say="Breathe with me. Nice and slow.">
      <div className="breathe-inner">
        <div className="b-glow" /><div className="b-ring" /><div className="b-orb" />
        <div className="b-text" aria-live="polite">
          <div className="b-phase"><span className="b-word">Breathe in</span><span className="b-count">for four</span></div>
          <div className="b-phase"><span className="b-word">Hold</span><span className="b-count">for two</span></div>
          <div className="b-phase"><span className="b-word">Breathe out</span><span className="b-count">for six</span></div>
        </div>
      </div>
      <div className="b-side"><div className="eyebrow">Try it now</div><p>Scroll slowly and breathe with the circle. A longer out-breath tells your body it is safe.</p></div>
      <div className="b-steps" aria-hidden="true"><span><i /></span><span><i /></span><span><i /></span></div>
    </section>
  );
}

export function Features() {
  return (
    <section className="feats" id="features" aria-labelledby="feat-h" data-roam="walk" data-roam-at="0.16,1" data-roam-say="Walk with me. These are my favourite tools.">
      <div className="feats-pin">
        <div className="wrap"><div className="sec-head"><div className="eyebrow">Inside the app</div><Display id="feat-h" className="display h2" parts={['Small tools for ', ['hard'], ' moments.']} /></div></div>
        <div className="feats-track">
          {FEATURES.map((f) => (
            <article className="feat" key={f.title}>
              <div className="feat-card"><div className="phone"><div className="screen">
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP export of the app screen */}
                <img className="app-shot" src={f.shot} alt={`${f.title} screen in the Soothely app`} width={600} height={1300} loading="lazy" decoding="async" />
              </div></div></div>
              <div><div className="tag">{f.tag}</div><h3>{f.title}</h3><p>{f.text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// The sky follows the moment you are reading (motion layer drives the colours).
export function Day() {
  return (
    <section className="sec day" id="day" aria-labelledby="day-h" data-roam="day" data-roam-anchor=".sky" data-roam-at="0.8,0,0,6">
      <div className="wrap">
        <div className="sec-head"><div className="eyebrow">A day with Soothely</div><Display id="day-h" className="display h2" parts={['There for the whole day, and the ', ['long'], ' night.']} /></div>
        <div className="day-grid">
          <div className="sky" aria-hidden="true">
            <div className="sky-grad" /><div className="sky-orb" />
            <svg className="sky-hill" viewBox="0 0 500 160" preserveAspectRatio="none"><path className="h1" d="M0 80 C90 30 170 40 260 80 C340 116 420 60 500 50 V160 H0Z" /><path className="h2" d="M0 120 C100 84 220 96 300 118 C380 138 450 110 500 104 V160 H0Z" /></svg>
            <div className="sky-time">{MOMENTS[0].time}</div><div className="sky-label">{MOMENTS[0].label}</div>
          </div>
          <div className="moments">
            {MOMENTS.map((m) => (
              <article className="moment" key={m.time} data-time={m.time} data-label={m.label}>
                <div className="t">{m.time} · {m.label}</div><h3>{m.title}</h3><p>{m.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Promises() {
  return (
    <section className="sec promises" id="safety" aria-labelledby="safe-h" data-roam="sit" data-roam-anchor=".help-pill" data-roam-at="0.5,0,0,4" data-roam-say="Help is always two taps away. You’re not alone.">
      <div className="wrap">
        <div className="sec-head"><div className="eyebrow">Our promises</div><Display id="safe-h" className="display h2" parts={['What we’ll ', ['always'], ' do.']} /></div>
        <div className="promise-list">
          {PROMISES.map((p) => (
            <p className="promise" key={p}>{p.split(/\s+/).map((w, i) => <span className="pw" key={i}>{w}{' '}</span>)}</p>
          ))}
        </div>
        <div className="promise-foot" data-reveal>
          <a className="help-pill" href={`tel:${HELPLINE.number}`}>{HELPLINE.name}: {HELPLINE.number}</a>
          <span>Free, 24/7 mental health helpline from the Government of India. In danger right now? Call <a href={`tel:${HELPLINE.emergency}`}>{HELPLINE.emergency}</a>.</span>
        </div>
      </div>
    </section>
  );
}
