import Link from 'next/link';
import { Display } from './Display';

const PRINCIPLES = [
  {
    num: '01',
    title: 'A guide, not a therapist.',
    text: 'Soothely helps with everyday stress and worry. It is not a medical service, and help lines are always one tap away.',
  },
  {
    num: '02',
    title: 'No sign-up to start.',
    text: 'Guest mode lets you try everything first. Saving your progress is up to you.',
  },
  {
    num: '03',
    title: 'Your data stays yours.',
    text: 'You can export or delete it from the app at any time.',
  },
] as const;

export function About({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  const SubHeading = headingAs === 'h1' ? 'h2' : 'h3';
  const RowHeading = headingAs === 'h1' ? 'h3' : 'h4';

  return (
    <section
      className="sec about"
      id="about"
      aria-labelledby="about-h"
      data-roam="sit"
      data-roam-anchor=".about-sooth"
      data-roam-at="0.5,0,0,6"
      data-roam-say="Slow on purpose."
    >
      <div className="wrap about-wrap">
        <div className="about-intro">
          <div className="sec-head">
            <div className="eyebrow">About</div>
            <Display as={headingAs} id="about-h" className="display h2" parts={['Made for the ', ['rough'], ' days.']} />
          </div>
          <p className="lede" data-reveal>
            Soothely is a calm place to go when the water gets rough: pick how you feel, and a gentle voice walks you through about ten minutes of steps.
          </p>
        </div>

        <div className="about-block" data-reveal>
          <SubHeading className="about-sub">Why we’re building it</SubHeading>
          <p className="about-p">
            Hard moments don’t wait for an appointment. We wanted something you can open in the middle of one, with no sign-up and no searching, that settles you down and points you to real help when you need more than an app.
          </p>
        </div>

        <div className="why-grid about-hold">
          <div className="why-head">
            <SubHeading className="about-sub" data-reveal>What we hold to</SubHeading>
          </div>
          <div className="why-body">
            <ol className="why-list" data-stagger>
              {PRINCIPLES.map((p) => (
                <li className="why-row" key={p.num}>
                  <span className="why-num" aria-hidden="true">{p.num}</span>
                  <div className="why-copy">
                    <RowHeading>{p.title}</RowHeading>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="about-foot" data-reveal>
          <div className="about-sooth">
            {/* eslint-disable-next-line @next/next/no-img-element -- brand mark SVG */}
            <img src="/brand/sooth.svg" alt="Soothe the turtle" width={1336} height={775} />
            <div className="about-sooth-copy">
              <SubHeading className="about-sub">Meet Soothe</SubHeading>
              <p className="about-p">Soothe is the little turtle who keeps you company in the app. Slow on purpose.</p>
            </div>
          </div>
          <Link className="why-link" href="/#join" scroll={false}>Join the early list</Link>
        </div>
      </div>
    </section>
  );
}
