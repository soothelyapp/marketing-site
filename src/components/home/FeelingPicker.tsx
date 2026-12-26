'use client';

import { useState, type CSSProperties } from 'react';
import { Display } from '@/components/Display';
import type { FeelingId } from '@/components/art/FeelingMark';
import { FeelingScene } from '@/components/art/FeelingScene';
import { SectionMeta } from './SectionMeta';

// `back` matches the ground colour of the feeling's drawing (art/FeelingScene).
const FEELINGS: { id: FeelingId; label: string; text: string; back: string }[] = [
  { id: 'anxious', label: 'Anxious', text: 'For worry, racing thoughts or feeling on edge.', back: '#7C4029' },
  { id: 'sad', label: 'Sad', text: 'For feeling low, disappointed or emotionally heavy.', back: '#34486A' },
  { id: 'angry', label: 'Angry', text: 'For frustration, irritation or feeling triggered.', back: '#6E2B27' },
  { id: 'overwhelmed', label: 'Overwhelmed', text: 'For pressure, overload or too much to manage.', back: '#2A3857' },
  { id: 'lonely', label: 'Lonely', text: 'For disconnection, isolation or feeling alone.', back: '#3A3560' },
  { id: 'unsure', label: 'I’m not sure', text: 'For when it’s hard to put the feeling into words.', back: '#46526A' },
];

export function FeelingPicker() {
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section className="sm-sec fp" id="soothe-me" aria-labelledby="fp-h">
      <div className="wrap">
        <SectionMeta label="What you get" />
        <Display as="h2" id="fp-h" className="display sm-h2 sm-h2--wide" parts={['A calm voice for whatever you’re feeling.']} />
        <p className="sm-body fp-intro" data-reveal>Turn over the card that feels closest.</p>

        <ul className="fp-row" data-pop>
          {FEELINGS.map((f, i) => (
            // A mouse turns the card by pointing at it. Touch and keyboard turn it with a tap or Enter.
            <li
              key={f.id}
              className={i === flipped ? 'is-flipped' : undefined}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setFlipped(i)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setFlipped(null)}
            >
              <button
                type="button"
                className="fp-card"
                aria-pressed={i === flipped}
                onClick={() => setFlipped((cur) => (cur === i ? null : i))}
              >
                <span className="fp-turn">
                  <span className="fp-face fp-front">
                    <FeelingScene id={f.id} />
                    {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would rasterise it */}
                    <img src={f.id === 'lonely' ? '/brand/sooth-sleep.svg' : '/brand/sooth-swim.svg'} alt="" width={1384} height={823} loading="lazy" />
                    <span className="fp-name">{f.label}</span>
                  </span>
                  <span className="fp-face fp-back" style={{ '--back': f.back } as CSSProperties}>
                    <span className="fp-name" aria-hidden="true">{f.label}</span>
                    <span className="fp-text">{f.text}</span>
                    <span className="fp-len">10–15 minutes of guided audio</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
