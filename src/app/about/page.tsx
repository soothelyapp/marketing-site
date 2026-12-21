import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { Display } from '@/components/Display';
import { SketchHope } from '@/components/art/SketchHope';
import { SectionMeta } from '@/components/home/SectionMeta';
import { MeetSootheTile } from '@/components/home/MeetSootheTile';

export const metadata: Metadata = pageMeta('/about', 'About Soothely | A Calmer Companion for Hard Moments', 'Why Soothely exists: an emotional well-being app with guided audio and everyday practices, plus Soothe, our turtle companion. Not a replacement for therapy.');

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="sm-sec sm-sec--page-top" id="about" aria-labelledby="about-h">
        <div className="wrap">
          <SectionMeta label="About Soothely" />

          <div className="sm-page-intro">
            <Display
              as="h1"
              id="about-h"
              className="display sm-h2 sm-h2--wide"
              parts={['A little more calm, a little more support.']}
            />
          </div>

          <div className="sm-about-story">
            <div className="sm-prose" data-reveal>
              <p>
                Soothely was created around a simple idea: everyone experiences difficult emotions, and sometimes a little guidance can help us navigate them.
              </p>
              <p>
                An argument, a stressful day at work, loneliness, uncertainty or simply feeling overwhelmed can affect how we think, feel and respond.
              </p>
              <p>
                In those moments, it can be difficult to know what to do next.
              </p>
              <p>
                Soothely aims to make emotional support more approachable through guided audio experiences, practical techniques and everyday practices.
              </p>
              <p>
                Our goal is to create a companion that helps people pause, work through difficult moments and make room for emotional well-being.
              </p>
            </div>

            <div className="sm-about-art" aria-hidden="true">
              <SketchHope className="sm-sketch-hope" />
            </div>
          </div>
        </div>
      </section>

      <section className="sm-sec sm-divider-top" id="what-is-soothely" aria-labelledby="about-what-h">
        <div className="wrap">
          <div className="sm-meet-grid">
            <div className="sm-meet-copy">
              <Display as="h2" id="about-what-h" className="display sm-h2" parts={['What Soothely is']} />
            </div>
            <div className="sm-prose" data-reveal>
              <p>
                Soothely is an emotional well-being app. It offers short guided audio experiences, simple breathing and grounding techniques, and gentle everyday practices like a Morning Mantra and an Evening Wind Down. Soothe, a calm turtle companion, guides you through each one.
              </p>
              <p>
                It is built for everyday hard moments: feeling anxious before something important, stressed after a long day, low, angry, lonely or simply overwhelmed. You choose how you feel, and Soothely suggests something that might help right now.
              </p>
              <p>
                Soothely is being built for people in India first, and it is currently in development. You can join the waitlist to hear when it is ready.
              </p>
              <p>
                Soothely is not related to other apps with similar names, such as tinnitus relief apps.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sm-sec sm-divider-top" id="how-we-work" aria-labelledby="about-how-h">
        <div className="wrap">
          <div className="sm-meet-grid">
            <div className="sm-meet-copy">
              <Display as="h2" id="about-how-h" className="display sm-h2" parts={['How we make Soothely']} />
            </div>
            <div className="sm-prose" data-reveal>
              <p>
                Everything in Soothely is written in plain, kind language. We focus on small steps you can take in a minute or two, not long programmes or big promises.
              </p>
              <p>
                Our techniques draw on widely used, evidence-informed approaches such as slow breathing, grounding and gentle reflection. Content will be reviewed by qualified mental health professionals before launch.
              </p>
              <p>
                Soothely supports everyday emotional well-being. It is not therapy, diagnosis or crisis care, and it always points you to real help when you need more than a calming moment. You can read more on our <Link href="/safety">safety page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sm-sec sm-divider-top" id="meet-soothe" aria-labelledby="about-soothe-h">
        <div className="wrap">
          <div className="sm-meet-grid">
            <div className="sm-meet-media">
              <MeetSootheTile withSoothe />
            </div>

            <div className="sm-meet-copy">
              <Display
                as="h2"
                id="about-soothe-h"
                className="display sm-h2"
                parts={['Meet Soothe']}
              />
              <div className="sm-prose" data-reveal>
                <p>
                  Soothe is our turtle companion, inspired by the patience and resilience of sea turtles.
                </p>
                <p>
                  Soothe represents the idea that progress doesn&apos;t have to be rushed. Sometimes moving forward starts with slowing down.
                </p>
                <p>
                  Soothe is thoughtful, patient and reassuring: a companion who reminds you to take things one step at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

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
