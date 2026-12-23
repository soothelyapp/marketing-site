import { Display } from '@/components/Display';
import { SectionMeta } from './SectionMeta';
import { InteractivePhone } from './InteractivePhone';

const FEELINGS = ['Anxious', 'Sad', 'Angry', 'Overwhelmed', 'Lonely', 'I’m not sure'] as const;

const STEPS = [
  {
    title: 'Choose a feeling',
    text: 'Open Soothe Me and pick the option that feels closest. If you can’t quite put your finger on it, choose “I’m not sure.”',
    feelings: true,
  },
  {
    title: 'Press play',
    text: 'Soothely suggests a short guided audio exercise for the feeling you chose. You can start listening straight away.',
  },
  {
    title: 'Follow along',
    text: 'A voice guides you through each step. You might notice the sounds around you, relax your shoulders or focus on your breathing. Go at your own pace.',
  },
] as const;

export function SootheMe() {
  return (
    <section className="sm-sec sm-divider-top" id="how-it-works" aria-labelledby="how-h">
      <div className="wrap">
        <SectionMeta label="How it works" />

        <Display
          as="h2"
          id="how-h"
          className="display sm-h2 sm-h2--wide sm-how-h2"
          parts={['You choose how you feel. Soothely guides you through what comes next.']}
        />

        <div className="sm-helps-grid">
          <ol className="sm-how-steps">
            {STEPS.map((step, i) => (
              <li key={step.title} data-reveal>
                <p className="sm-how-num">Step {i + 1}</p>
                <h3 className="sm-how-title">{step.title}</h3>
                <p className="sm-body">{step.text}</p>
                {'feelings' in step && (
                  <ul className="sm-feel-grid" aria-label="Feeling options">
                    {FEELINGS.map((label) => (
                      <li key={label}>{label}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>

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
