import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { PageTransition } from '@/components/PageTransition';
import { Display } from '@/components/Display';
import { HelpContact } from '@/components/HelpContact';
import { SketchLighthouse } from '@/components/art/SketchLighthouse';

export const metadata: Metadata = pageMeta('/safety', 'Safety and Boundaries | What Soothely Is and Is Not', 'Soothely supports everyday emotional well-being. It does not provide diagnosis, treatment, therapy or crisis care. Find urgent help lines here.');

const NOT_PROVIDED = [
  'Mental health diagnosis',
  'Medical treatment',
  'Psychotherapy',
  'Crisis intervention or emergency services',
] as const;

const WHEN_TO_REACH_OUT = [
  'Difficult feelings last for more than two weeks or keep coming back',
  'You are finding it hard to sleep, eat, work, study or look after yourself',
  'Panic attacks are happening often, or you are avoiding places because of them',
  'You are using alcohol or other substances to cope',
  'You have thoughts of harming yourself or ending your life',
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

      <section className="sm-sec sm-divider-top" id="when-to-get-help" aria-labelledby="safety-when-h">
        <div className="wrap">
          <div className="sm-safety-grid">
            <div>
              <Display as="h2" id="safety-when-h" className="display sm-h2" parts={['When to reach out for help']} />
            </div>
            <div className="sm-prose" data-reveal>
              <p>A calming moment can help with everyday stress. Please reach out to a doctor, counsellor or helpline if:</p>
              <ul>
                {WHEN_TO_REACH_OUT.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                If you or someone else is in immediate danger, call 112. In India, Tele-MANAS offers free, confidential mental health support 24 hours a day on 14416, in several Indian languages.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sm-sec sm-divider-top" id="how-soothely-helps-safely" aria-labelledby="safety-how-h">
        <div className="wrap">
          <div className="sm-safety-grid">
            <div>
              <Display as="h2" id="safety-how-h" className="display sm-h2" parts={['How Soothely keeps you pointed to real help']} />
            </div>
            <div className="sm-prose" data-reveal>
              <p>
                The app is being designed with a clear &ldquo;Get help now&rdquo; option, so crisis helplines are always a tap away, whatever screen you are on.
              </p>
              <p>
                Soothely&apos;s guided experiences are short and gentle. They are meant to help you slow down and steady yourself, not to replace a conversation with a professional or someone you trust.
              </p>
              <p>
                Our content will be developed with input and review from qualified mental health professionals, and we will keep updating it as we learn.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HelpContact headingAs="h2" />
    </PageTransition>
  );
}
