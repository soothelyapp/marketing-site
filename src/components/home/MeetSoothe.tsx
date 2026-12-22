import { Display } from '@/components/Display';
import { SectionMeta } from './SectionMeta';
import { MeetSootheTile } from './MeetSootheTile';

export function MeetSoothe() {
  return (
    <section className="sm-sec" id="meet" aria-labelledby="meet-h">
      <div className="wrap">
        <SectionMeta label="Meet Soothe" />

        <div className="sm-meet-grid sm-meet-grid--home">
          <div className="sm-meet-media">
            <MeetSootheTile withSoothe />
          </div>

          <div className="sm-meet-copy">
            <Display as="h2" id="meet-h" className="display sm-h2" parts={['Hello, I’m Soothe.']} />
            <p className="sm-body" data-reveal>
              Maybe you’re still thinking about an argument. Maybe the day feels too full, or you feel alone even with people around you. Sometimes it’s hard to put a name to what you’re feeling.
            </p>
            <p className="sm-meet-close" data-reveal>
              You don’t have to find the right words. We can start with a breath.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
