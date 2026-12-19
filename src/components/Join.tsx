'use client';

import { useEffect, useRef, useState } from 'react';
import { Display } from './Display';
import { Sea } from './Sea';
import { SketchShore } from './art/SketchShore';
import { SectionMeta } from './home/SectionMeta';

type State = { step: 'form'; error?: string } | { step: 'joining'; email: string } | { step: 'done'; email: string };

/*
  Waitlist sign-up. Submits to POST /api/waitlist with a honeypot field and keeps
  the form, joining, error, and done states, dispatching `soothely:joined` and
  running the tide transition on success.
*/
export function Join({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
} = {}) {
  const [state, setState] = useState<State>({ step: 'form' });
  const card = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.step === 'joining') return;
    const fd = new FormData(e.currentTarget);
    const email = fd.get('email')?.toString().trim() ?? '';
    const website = fd.get('website')?.toString().trim() ?? '';
    if (!email) {
      setState({ step: 'form', error: 'That email doesn’t look right.' });
      return;
    }
    setState({ step: 'joining', email });
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, website }),
      });
      if (res.ok) {
        setState({ step: 'done', email });
        window.dispatchEvent(new CustomEvent('soothely:joined', { detail: { email } }));
        return;
      }
      setState({
        step: 'form',
        error: res.status === 400
          ? 'That email doesn’t look right.'
          : 'We couldn’t add you just now. Please try again in a moment.',
      });
    } catch {
      setState({
        step: 'form',
        error: 'We couldn’t add you just now. Please try again in a moment.',
      });
    }
  }

  useEffect(() => {
    if (state.step !== 'done' || !card.current) return;
    card.current.focus({ preventScroll: true });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // a calm beat to read the message, then the tide rises and carries you back to the top
    const t = window.setTimeout(riseTide, 2600);
    return () => window.clearTimeout(t);
  }, [state.step]);

  return (
    <section
      className="cta sm-join"
      id="join"
      aria-labelledby="join-h"
      data-roam="wave"
      data-roam-anchor=".cta-scene"
      data-roam-at="0.5,0.74"
      data-roam-say="Take a breath. I’ll be here."
    >
      <div className="wrap">
        <SectionMeta label="Join the waitlist" />

        <div className="sm-join-card">
          <div className="sm-join-copy">
            <Display
              as={headingAs}
              id="join-h"
              className="display sm-h2"
              parts={['Be among the first to experience Soothely.']}
            />
            <p className="sm-body">
              A little support can go a long way. We&apos;re building Soothely to help you navigate difficult emotions, find moments of calm and make space for emotional well-being. Join our waitlist and be among the first to know when Soothely is ready.
            </p>
          </div>

          <div className="sm-join-form-col">
            {state.step !== 'done' ? (
              <>
                <form onSubmit={submit} className={state.step === 'joining' ? 'su-loading' : undefined}>
                  <label htmlFor="email" className="sr">Email address</label>
                  <input
                    ref={input}
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    autoComplete="email"
                    readOnly={state.step === 'joining'}
                    onChange={() => {
                      if (state.step === 'form' && state.error) setState({ step: 'form' });
                    }}
                  />
                  <div className="hp" aria-hidden="true">
                    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  </div>
                  <button className="btn" type="submit" data-magnet aria-busy={state.step === 'joining'}>
                    {state.step === 'joining' ? (
                      <>
                        <span>Joining</span>
                        <span className="su-dots"><i /><i /><i /></span>
                      </>
                    ) : (
                      'Join the Waitlist'
                    )}
                  </button>
                </form>
                {state.step === 'form' && state.error && (
                  <p className="su-err" role="alert">{state.error}</p>
                )}
                <p className="su-note">One email when Soothely launches. No spam, and we never share it.</p>
              </>
            ) : (
              <div className="su-calm" role="status" tabIndex={-1} ref={card}>
                <p className="su-calm-h">Thank you for joining us.</p>
                <p className="su-calm-p">We&apos;ll be in touch with updates on Soothely.</p>
                <button
                  type="button"
                  className="su-again"
                  onClick={() => {
                    setState({ step: 'form' });
                    window.setTimeout(() => input.current?.focus(), 0);
                  }}
                >
                  Use a different email
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="sm-join-shore" aria-hidden="true">
        <SketchShore className="sm-sketch-shore" />
      </div>
      <Sea config={{ base: 160, amp: 20, f: 2, speed: 0.8 }} ride className="cta-scene" />
    </section>
  );
}

const WAVE = 'M0 60 C120 20 240 20 360 60 S600 100 720 60 S960 20 1080 60 S1320 100 1440 60 V200 H0Z';

// The tide: water rises from the bottom with Soothe on the crest, covers the page, and as it
// passes over the top the page is back at the start.
function riseTide() {
  const tide = document.createElement('div');
  tide.className = 'tide';
  tide.setAttribute('aria-hidden', 'true');
  tide.innerHTML =
    `<div class="tide-top"><svg class="tide-w tide-w1" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${WAVE} ${WAVE.replace(/(\d+(?:\.\d+)?) (\d+)/g, (_, x, y) => `${+x + 1440} ${y}`)}"/></svg>` +
    `<svg class="tide-w tide-w2" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${WAVE} ${WAVE.replace(/(\d+(?:\.\d+)?) (\d+)/g, (_, x, y) => `${+x + 1440} ${y}`)}"/></svg>` +
    '<img class="tide-sooth" src="/brand/sooth-swim.svg" alt="" width="1384" height="823"></div><div class="tide-body"></div>';
  document.body.appendChild(tide);
  const up = tide.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], { duration: 2200, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
  up.onfinish = () => {
    window.dispatchEvent(new CustomEvent('soothely:scrollto', { detail: { y: 0, immediate: true } }));
    window.setTimeout(() => {
      const out = tide.animate([{ transform: 'translateY(0%)' }, { transform: 'translateY(-115%)' }], { duration: 1800, easing: 'cubic-bezier(.55,0,.35,1)', fill: 'forwards' });
      out.onfinish = () => tide.remove();
    }, 350);
  };
}
