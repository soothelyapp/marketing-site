import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { Display } from '@/components/Display';
import { SectionMeta } from '@/components/home/SectionMeta';
import { EverydayPractices } from '@/components/home/EverydayPractices';

export const metadata: Metadata = pageMeta('/how-it-works', 'How Soothely Works | Pick a Feeling, Listen, Follow Along', 'Choose how you feel (anxiety, sadness, anger, stress, loneliness) and follow a guided audio experience of about 10 to 15 minutes. Soothely is in development.');

const STEPS = [
  {
    num: '01',
    title: "Choose how you're feeling",
    text: 'Open Soothe Me and select the emotion that best describes how you feel. You can choose anxiety, sadness, anger, stress, loneliness or "I\'m not sure what I\'m feeling."',
  },
  {
    num: '02',
    title: 'Begin your guided experience',
    text: 'Soothely recommends a guided audio experience designed for that emotion. Each experience is approximately 10 to 15 minutes long.',
  },
  {
    num: '03',
    title: 'Listen and follow along',
    text: 'The audio guides you through practical exercises and techniques. You can focus on the experience without having to navigate multiple choices.',
  },
  {
    num: '04',
    title: 'Return whenever you need support',
    text: 'Difficult emotions can arise at any time. Soothely is designed to be a companion you can return to whenever you need a moment of support.',
  },
] as const;

const CATEGORIES = [
  {
    name: 'Anxiety',
    desc: 'For moments of worry, fear, racing thoughts or feeling overwhelmed. Includes dedicated guidance for moments of panic.',
  },
  {
    name: 'Sadness',
    desc: 'For moments of feeling low, disappointed, emotionally heavy or discouraged.',
  },
  {
    name: 'Anger',
    desc: 'For moments of frustration, irritation or feeling emotionally triggered.',
  },
  {
    name: 'Stress',
    desc: 'For moments of pressure, overload or feeling like there is too much to manage.',
  },
  {
    name: 'Loneliness',
    desc: 'For moments of disconnection, isolation or feeling alone.',
  },
  {
    name: "I'm not sure what I'm feeling",
    desc: "Sometimes it's difficult to put an emotion into words. This option provides a starting point even when you aren't sure how to describe what you're experiencing.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <PageTransition>
      <section className="sm-sec sm-sec--page-top" id="how-it-works" aria-labelledby="how-h">
        <div className="wrap">
          <SectionMeta label="How it works" />

          <div className="sm-page-intro">
            <Display
              as="h1"
              id="how-h"
              className="display sm-h2 sm-h2--wide"
              parts={['Simple support, one moment at a time.']}
            />
            <p className="sm-body">Soothely is designed to make getting support straightforward.</p>
          </div>

          <ol className="sm-num-list">
            {STEPS.map((step) => (
              <li className="sm-num-row" key={step.num}>
                <span className="sm-num" aria-hidden="true">{step.num}</span>
                <div className="sm-num-body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sm-sec sm-divider-top" id="categories" aria-labelledby="cat-h">
        <div className="wrap">
          <SectionMeta label="Soothe Me" />

          <div className="sm-page-intro">
            <Display
              as="h2"
              id="cat-h"
              className="display sm-h2 sm-h2--wide"
              parts={['Support for different emotional experiences']}
            />
            <p className="sm-body">
              Soothely&apos;s guided experiences are organised around five broad emotional categories.
            </p>
          </div>

          <ul className="sm-num-list">
            {CATEGORIES.map((cat) => (
              <li className="sm-cat-row" key={cat.name}>
                <h3 className="sm-cat-name">{cat.name}</h3>
                <p className="sm-cat-desc">{cat.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EverydayPractices />

      <section className="sm-sec">
        <div className="wrap">
          <div className="sm-close-cta">
            <div className="sm-close-cta-copy">
              <h2>Be among the first to experience Soothely.</h2>
              <p>Join our waitlist and be among the first to know when Soothely is ready.</p>
            </div>
            <Link className="sm-btn" href="/#join" scroll={false}>
              Join the Waitlist
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
