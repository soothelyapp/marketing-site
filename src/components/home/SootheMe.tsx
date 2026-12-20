import { Display } from '@/components/Display';
import { SectionMeta } from './SectionMeta';
import { InteractivePhone } from './InteractivePhone';

const FEELINGS = [
  'Anxiety',
  'Sadness',
  'Anger',
  'Stress',
  'Loneliness',
  "I'm not sure what I'm feeling",
] as const;

export function SootheMe() {
  return (
    <section className="sm-sec sm-divider-top" id="helps" aria-labelledby="helps-h">
      <div className="wrap">
        <SectionMeta label="How Soothely helps" />

        <div className="sm-helps-grid">
          <div className="sm-helps-copy">
            <Display
              as="h2"
              id="helps-h"
              className="display sm-h2"
              parts={['Support for the moments that matter.']}
            />
            <p className="sm-body" data-reveal>
              Whether you&apos;re dealing with a difficult emotion or simply want to create a little more calm in your day, Soothely offers guided experiences to support you.
            </p>

            <div className="sm-helps-sub" data-reveal>
              <p className="sm-helps-sub-h">
                Soothe Me. When you&apos;re not feeling okay, start here.
              </p>
              <p className="sm-body-sm">
                Choose how you&apos;re feeling and let Soothely guide you through a focused audio experience designed to help you work through that emotion.
              </p>

              <ul className="sm-feel-grid" aria-label="Emotional categories">
                {FEELINGS.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>

              <div className="sm-helps-notes">
                <p>
                  Each selection leads to a guided audio experience of approximately 10 to 15 minutes. You don&apos;t need to figure out what to do next. Just listen and follow along.
                </p>
                <p>
                  For moments of panic, Soothely will also offer dedicated panic-support guidance within the anxiety experience.
                </p>
              </div>
            </div>
          </div>

          <div className="sm-helps-visual">
            <div className="sm-phone-panel">
              <InteractivePhone initialScreen="comfort" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
