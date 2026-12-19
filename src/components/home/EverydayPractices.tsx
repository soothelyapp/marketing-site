import { Display } from '@/components/Display';
import { SectionMeta } from './SectionMeta';

const PRACTICES = [
  {
    title: 'Soothe Me',
    text: "When you're not feeling okay, start here.",
    meta: 'ANYTIME · 10–15 MIN',
  },
  {
    title: 'Morning Mantra',
    text: 'A short morning practice with thoughtful affirmations and encouraging words to help you begin the day with a positive, grounded mindset.',
    meta: 'MORNING · AFFIRMATIONS',
  },
  {
    title: 'Evening Wind Down',
    text: "A calming evening experience to help you reflect, let go of the day's tension and prepare for rest.",
    meta: 'EVENING · REFLECTION',
  },
  {
    title: 'Breathe',
    text: 'Guided breathing exercises to help you slow down, reconnect with the present moment and create space for calm.',
    meta: 'ANYTIME · BREATHING',
  },
] as const;

const MORNING_H1 = 'M0 120 C180 50 360 60 560 118 C740 170 920 80 1200 70 V220 H0Z';
const MORNING_H2 = 'M0 170 C220 120 460 140 640 168 C820 196 1000 150 1200 144 V220 H0Z';

export function EverydayPractices({ indexLabel = '[003]' }: { indexLabel?: string } = {}) {
  return (
    <section className="sm-sec sm-divider-top" id="practices" aria-labelledby="practices-h">
      <div className="wrap">
        <SectionMeta label="/ EVERYDAY PRACTICES" index={indexLabel} />

        <div className="sm-prac-head">
          <Display
            as="h2"
            id="practices-h"
            className="display sm-h2 sm-h2--wide"
            parts={["Emotional well-being isn't only about difficult moments."]}
          />
          <p className="sm-body" data-reveal>
            Soothely also includes simple practices that you can make part of your day.
          </p>
        </div>

        <div className="sm-prac-grid">
          <div className="sm-morning-tile" data-reveal>
            <div className="sm-morning-sun" aria-hidden="true" />
            <svg className="sm-morning-hills" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
              <path d={MORNING_H1} fill="#E8A58A" />
              <path d={MORNING_H2} fill="#C98A78" />
            </svg>

            <div className="sm-overlay-card">
              <p className="sm-small-label">MORNING MANTRA</p>
              <p className="sm-overlay-title">Start your day with intention.</p>
              <p className="sm-overlay-meta">Short · Affirmations</p>
            </div>
          </div>

          <ul className="sm-row-list" data-stagger>
            {PRACTICES.map((item) => (
              <li className="sm-row" key={item.title}>
                <h3 className="sm-row-h">{item.title}</h3>
                <p className="sm-row-p">{item.text}</p>
                <p className="sm-row-meta">{item.meta}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
