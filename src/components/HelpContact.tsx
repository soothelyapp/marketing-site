import { HELPLINE } from '@/content/home';
import { getSiteContent } from '@/lib/site';

export async function HelpContact({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  const { settings } = await getSiteContent();
  const email = settings.contactEmail.trim();
  const Heading = headingAs;

  return (
    <section className="sec help-contact" id="contact" aria-labelledby="help-now-h">
      <div className="wrap">
        <div className={`help-cols${email ? '' : ' is-single'}`} data-stagger>
          <div className="help-col">
            <Heading id="help-now-h" className="help-col-h">Need help right now?</Heading>
            <div className="help-lines">
              <a className="help-line" href={`tel:${HELPLINE.number}`}>
                <strong className="help-num">{HELPLINE.number}</strong>
                <span className="help-meta">{HELPLINE.name} — free, 24×7, Govt. of India</span>
              </a>
              <a className="help-line" href={`tel:${HELPLINE.emergency}`}>
                <strong className="help-num">{HELPLINE.emergency}</strong>
                <span className="help-meta">Emergency</span>
              </a>
            </div>
          </div>

          {email && (
            <div className="help-col">
              <Heading className="help-col-h">Still have a question?</Heading>
              <p className="help-copy">Write to us and a real person will reply.</p>
              <a className="help-email" href={`mailto:${email}`}>{email}</a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
