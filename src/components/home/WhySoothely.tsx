import { Display } from '@/components/Display';
import { SketchHands } from '@/components/art/SketchHands';

export function WhySoothely() {
  return (
    <section className="sm-sec" id="why" aria-labelledby="why-h">
      <div className="wrap">
        <div className="sm-why-card">
          <div className="sm-why-art" aria-hidden="true">
            <SketchHands className="sm-sketch-hands" />
          </div>

          <div className="sm-why-head">
            <p className="sm-label">Why Soothely</p>
            <Display as="h2" id="why-h" className="display sm-why-h2" parts={['One less decision on a difficult day.']} />
            <p className="sm-why-p">
              When your mind is already busy, choosing an exercise can feel like another task. Soothely suggests one place to start. There’s no streak to keep up and no pressure to come back tomorrow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
