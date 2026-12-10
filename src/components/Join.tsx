'use client';

import { useEffect, useRef, useState } from 'react';
import { Display } from './Display';
import { Sea } from './Sea';

type State = { step: 'form' } | { step: 'joining'; email: string } | { step: 'done'; email: string; place: number };

// A stable "place on the list" from the email, so it reads the same if they come back.
const placeFor = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return 1180 + (h % 260); };

/*
  Early-list sign-up. The backend has no early-list endpoint yet, so nothing is sent: the card
  says so. When the endpoint exists, call it in `submit` and keep the same three states.
*/
export function Join() {
  const [state, setState] = useState<State>({ step: 'form' });
  const card = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email')?.toString().trim() ?? '';
    if (!email) return;
    setState({ step: 'joining', email });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      setState({ step: 'done', email, place: placeFor(email) });
      window.dispatchEvent(new CustomEvent('soothely:joined', { detail: { email } }));
    }, still ? 150 : 900);
  }

  useEffect(() => {
    if (state.step !== 'done' || !card.current) return;
    card.current.focus({ preventScroll: true });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    floatUp(card.current);
  }, [state.step]);

  async function share(btn: HTMLButtonElement) {
    const url = location.href.split('#')[0];
    if (navigator.share) { navigator.share({ title: 'Soothely', text: 'Soothely, your instant guide to calm. Join the early list:', url }).catch(() => {}); return; }
    try { await navigator.clipboard.writeText(url); btn.textContent = 'Link copied'; } catch { btn.textContent = url; }
    window.setTimeout(() => { btn.textContent = 'Share with a friend'; }, 2000);
  }

  return (
    <section className="cta" id="join" aria-labelledby="join-h" data-roam="wave" data-roam-anchor=".cta-scene" data-roam-at="0.5,0.74" data-roam-say="Take a breath. I’ll be here.">
      <div className="wrap">
        <div className="eyebrow">Coming soon to iOS and Android</div>
        <Display id="join-h" parts={['Take a breath. We’ll be ', ['here'], '.']} />
        <p className="lede" style={{ textAlign: 'center' }}>Join the early list and we’ll let you know the moment Soothely is ready.</p>
        {state.step !== 'done' ? (
          <form onSubmit={submit} className={state.step === 'joining' ? 'su-loading' : undefined}>
            <label htmlFor="email" className="sr">Email address</label>
            <input ref={input} id="email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" readOnly={state.step === 'joining'} />
            <button className="btn" type="submit" data-magnet aria-busy={state.step === 'joining'}>
              {state.step === 'joining' ? <><span>Joining</span><span className="su-dots"><i /><i /><i /></span></> : 'Join the early list'}
            </button>
          </form>
        ) : (
          <div className="su su--classic" role="status" tabIndex={-1} ref={card}>
            <svg className="su-badge" viewBox="0 0 52 52" aria-hidden="true"><path className="su-ring" d="M26 3l20 11.5v23L26 49 6 37.5v-23z" /><path className="su-tick" d="M15.5 27.5l7 7 14-15" /></svg>
            <div className="su-body">
              <p className="su-h">You’re on the list!</p>
              <p className="su-p">We’ll write to <b>{state.email}</b> as soon as Soothely is ready.</p>
              <p className="su-pos">You’re <b className="su-n">#{state.place.toLocaleString('en-IN')}</b> on the early list</p>
              <div className="su-act">
                <button type="button" className="su-share" onClick={(e) => share(e.currentTarget)}>Share with a friend</button>
                <button type="button" className="su-again" onClick={() => { setState({ step: 'form' }); window.setTimeout(() => input.current?.focus(), 0); }}>Use a different email</button>
              </div>
              <p className="su-demo">Preview build: the early list isn’t connected yet, so no email was sent.</p>
            </div>
          </div>
        )}
      </div>
      <Sea config={{ base: 160, amp: 20, f: 2, speed: 0.8 }} ride className="cta-scene" />
    </section>
  );
}

// Soft bubbles and hearts float up from the card, like a slow breath.
function floatUp(card: HTMLElement) {
  const layer = document.createElement('div');
  layer.className = 'su-fx';
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 6000);
  const c = card.getBoundingClientRect();
  const cols = [getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#26243F', '#8E7FB0', '#F2A08C', '#8E7FB0'];
  const HEART = '<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
  const DOT = '<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".55"/><circle cx="8.5" cy="8.5" r="3" fill="#FFFDF8" opacity=".6"/></svg>';
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('span');
    const s = 12 + Math.random() * 16;
    p.style.cssText = `left:${c.left + 20 + Math.random() * (c.width - 40)}px;top:${c.top + c.height * (0.4 + Math.random() * 0.5)}px;width:${s}px;height:${s}px;color:${cols[i % cols.length]}`;
    p.innerHTML = i % 3 ? DOT : HEART;
    layer.appendChild(p);
    const sway = (Math.random() - 0.5) * 60;
    p.animate(
      [{ transform: 'translate(0,0) scale(.4)', opacity: 0 }, { transform: `translate(${sway * 0.5}px,-80px) scale(1)`, opacity: 0.95, offset: 0.25 }, { transform: `translate(${sway}px,-${220 + Math.random() * 160}px) scale(.85)`, opacity: 0 }],
      { duration: 2600 + Math.random() * 1600, delay: Math.random() * 600, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'both' },
    );
  }
}
