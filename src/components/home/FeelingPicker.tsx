'use client';

import { useState } from 'react';
import { Display } from '@/components/Display';
import type { FeelingId } from '@/components/art/FeelingMark';
import { FeelingScene } from '@/components/art/FeelingScene';
import { SectionMeta } from './SectionMeta';

const FEELINGS: { id: FeelingId; label: string; text: string }[] = [
  { id: 'anxious', label: 'Anxious', text: 'For worry, racing thoughts or feeling on edge.' },
  { id: 'sad', label: 'Sad', text: 'For feeling low, disappointed or emotionally heavy.' },
  { id: 'angry', label: 'Angry', text: 'For frustration, irritation or feeling triggered.' },
  { id: 'overwhelmed', label: 'Overwhelmed', text: 'For pressure, overload or too much to manage.' },
  { id: 'lonely', label: 'Lonely', text: 'For disconnection, isolation or feeling alone.' },
  { id: 'unsure', label: 'Not sure', text: 'For when it’s hard to put the feeling into words.' },
];

export function FeelingPicker() {
  const [open, setOpen] = useState(0);

  return (
    <section className="sm-sec fp" id="soothe-me" aria-labelledby="fp-h">
      <div className="wrap">
        <SectionMeta label="What you get" />
        <Display as="h2" id="fp-h" className="display sm-h2 sm-h2--wide" parts={['A calm voice for whatever you’re feeling.']} />
        <p className="sm-body fp-intro" data-reveal>Pick a feeling and follow 10–15 minutes of guided audio.</p>

        <ul className="fp-row" data-pop>
          {FEELINGS.map((f, i) => (
            <li key={f.id} className={`fp-panel fp-panel--${f.id}${i === open ? ' is-open' : ''}`}>
              <button type="button" aria-expanded={i === open} aria-controls={`fp-${f.id}`} onClick={() => setOpen(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}>
                <FeelingScene id={f.id} />
                {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would rasterise it */}
                <img src={f.id === 'lonely' ? '/brand/sooth-sleep.svg' : '/brand/sooth-swim.svg'} alt="" width={1384} height={823} loading="lazy" />
                <span className="fp-name">{f.label}</span>
              </button>
              <p id={`fp-${f.id}`} aria-hidden={i !== open}>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
