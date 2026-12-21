import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { PageTransition } from '@/components/PageTransition';
import { Display } from '@/components/Display';
import { HelpContact } from '@/components/HelpContact';
import { SketchLighthouse } from '@/components/art/SketchLighthouse';

export const metadata: Metadata = pageMeta('/safety', 'Safety | Soothely', 'Supportive experiences, with clear boundaries. Soothely is designed to support everyday emotional well-being and is not a substitute for professional mental health care.');

const NOT_PROVIDED = [
  'Mental health diagnosis',
  'Medical treatment',
  'Psychotherapy',
  'Crisis intervention or emergency services',
] as const;

export default function SafetyPage() {
  return (
    <PageTransition>
      <section className="sm-sec sm-sec--page-top sm-safety-wrap" id="safety" aria-labelledby="safety-h">
        <div className="sm-safety-lighthouse" aria-hidden="true">
          <SketchLighthouse />
        </div>
        <div className="wrap">
          <div className="sm-page-intro">
            <Display
              as="h1"
              id="safety-h"
              className="display sm-h2 sm-h2--wide"
              parts={['Supportive experiences, with clear boundaries.']}
            />
            <p className="sm-body">
              Soothely is designed to support everyday emotional well-being through guided experiences and evidence-informed techniques. It is not a substitute for professional mental health care.
            </p>
          </div>

          <div className="sm-safety-grid">
            <div className="sm-safety-box">
              <p className="sm-small-label">Soothely does not provide:</p>
              <ul className="sm-safety-rows">
                {NOT_PROVIDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="sm-prose" data-reveal>
              <p>
                Our content will be developed with care, with appropriate input and review from qualified mental health professionals.
              </p>
              <p>
                If you&apos;re experiencing persistent or severe emotional distress, please seek support from a qualified mental health professional.
              </p>
              <p>
                If you are in immediate danger or experiencing a mental health emergency, contact your local emergency services or an appropriate crisis support service.
              </p>
              <p className="sm-safety-bold">Your well-being matters.</p>
            </div>
          </div>
        </div>
      </section>

      <HelpContact headingAs="h2" />
    </PageTransition>
  );
}
