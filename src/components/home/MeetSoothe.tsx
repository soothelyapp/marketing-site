import Link from 'next/link';
import { SectionMeta } from './SectionMeta';
import { MeetSootheTile } from './MeetSootheTile';

export function MeetSoothe() {
  return (
    <section className="sm-sec" id="meet" aria-labelledby="meet-h">
      <div className="wrap">
        <SectionMeta label="/ MEET SOOTHE" index="[001]" />

        <div className="sm-meet-grid">
          <div className="sm-meet-media" data-reveal>
            <MeetSootheTile />
            <div className="sm-tile-caption">
              <strong>Meet Soothe, your companion.</strong>
              <span>Thoughtful, patient and reassuring.</span>
            </div>
          </div>

          <div className="sm-meet-copy">
            <h2 id="meet-h" className="sm-quote" data-reveal>
              Hello, I&apos;m Soothe. Life doesn&apos;t always go as planned. Some days feel overwhelming. Some moments leave us anxious, angry, sad or disconnected.
            </h2>

            <div className="sm-meet-sub" data-stagger>
              <div className="sm-meet-note">
                <p className="sm-body-sm">
                  You don&apos;t have to figure everything out at once. I&apos;m here to help you pause, work through difficult moments and find your way back to a little calm.
                </p>
                <Link className="sm-link" href="/#join" scroll={false}>
                  Join the Waitlist
                </Link>
              </div>

              <div className="sm-reminder">
                <p className="sm-small-label">A LITTLE REMINDER</p>
                <p className="sm-reminder-big">It&apos;s okay to pause for a moment.</p>
                <p className="sm-reminder-sm">Let&apos;s take this one step at a time.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
