import Link from 'next/link';
import { Display } from '@/components/Display';
import { LEGAL_PAGES_LIVE } from '@/lib/seo';

// Short privacy promise, placed right before the waitlist form.
export function PrivacyNote() {
  return (
    <section className="sm-sec sm-divider-top sm-privacy" id="your-privacy" aria-labelledby="privacy-note-h">
      <div className="wrap sm-privacy-grid">
        <Display as="h2" id="privacy-note-h" className="display sm-privacy-h" parts={['Your feelings are personal.']} />
        <div className="sm-privacy-copy" data-reveal>
          <p className="sm-body">
            We don’t sell your personal data or use what you share about your feelings for advertising. Anonymous usage statistics are off unless you choose to turn them on.
          </p>
          {LEGAL_PAGES_LIVE && (
            <Link className="sm-link" href="/privacy">
              Read our Privacy Policy
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
