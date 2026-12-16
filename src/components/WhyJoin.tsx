import Link from 'next/link';
import { Display } from './Display';

const REASONS = [
  {
    num: '01',
    title: 'Hear the day it lands.',
    text: 'One email the moment Soothely is on the App Store and Google Play.',
  },
  {
    num: '02',
    title: 'Calm in about ten minutes.',
    text: 'Pick how you feel and a gentle voice walks you through it, step by step.',
  },
  {
    num: '03',
    title: 'Help is one tap away.',
    text: 'Tele-MANAS 14416 and 112 sit inside the app, free, even offline.',
  },
  {
    num: '04',
    title: 'Your email, nothing else.',
    text: 'We only use it to tell you about launch. No ads, no selling it.',
  },
] as const;

export function WhyJoin({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  return (
    <section className="sec why" id="why" aria-labelledby="why-h">
      <div className="wrap why-grid">
        <div className="why-head">
          <div className="sec-head">
            <div className="eyebrow">Early list</div>
            <Display as={headingAs} id="why-h" className="display h2" parts={['Why join the ', ['early'], ' list?']} />
          </div>
          <p className="lede" data-reveal>Four quiet reasons to leave your email before we open the doors.</p>
        </div>
        <div className="why-body">
          <ol className="why-list" data-stagger>
            {REASONS.map((r) => (
              <li className="why-row" key={r.num}>
                <span className="why-num" aria-hidden="true">{r.num}</span>
                <div className="why-copy">
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link className="why-link" href="/#join" scroll={false}>Join the early list</Link>
        </div>
      </div>
    </section>
  );
}
