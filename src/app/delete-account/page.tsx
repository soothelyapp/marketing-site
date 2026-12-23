import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { Display } from '@/components/Display';
import { DeleteAccountForm } from '@/components/DeleteAccountForm';
import { HELPLINE } from '@/content/home';
import { getSiteContent } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Delete your account — Soothely',
  description: 'Delete your Soothely account and the data linked to it, with or without the app.',
};

export default async function DeleteAccountPage() {
  const { settings } = await getSiteContent();
  const email = settings.contactEmail.trim();

  return (
    <PageTransition>
      <section className="sec del" aria-labelledby="delete-h">
        <div className="wrap del-wrap">
          <header className="legal-head">
            <div className="eyebrow">Your data</div>
            <Display
              as="h1"
              id="delete-h"
              className="display h2 legal-title"
              parts={['Delete your Soothely ', ['account']]}
            />
            <p className="lede legal-summary">
              You can delete your account in the app (Me → Your data → Delete account) or right here without the app.
            </p>
          </header>

          <div className="del-body">
            <div className="del-info">
              <h2 className="legal-h2">What gets deleted</h2>
              <p className="legal-p">
                Deleting your account removes the data linked to it: your email address, password hash or Google account link, sign-in timestamps, onboarding answers and preferences (optional name, gender, age range, goal, tone, voice, colour theme, what helps you, music and reminder settings, and your 18+ confirmation time), check-ins, finished practices, walks (including step counts), reads, saved favourites, push notification token, privacy choices record, app-open dates, and any website waitlist entry with the same verified email.
              </p>
              <p className="legal-p">
                <strong>What stays:</strong> two small records remain. Security records keep a random account ID and a scrambled IP address for up to 400 days, and a deletion record keeps the date and a scrambled email address. Neither contains your name, email address or app activity.
              </p>
              <p className="legal-p">
                Deletion is immediate and cannot be undone. Read more about your choices in{' '}
                <Link className="legal-link" href="/privacy#rights">Your rights in our privacy policy</Link>.
              </p>
            </div>

            <DeleteAccountForm contactEmail={email} />

            <div className="del-guests">
              <h2 className="legal-h2">Using Soothely as a guest?</h2>
              <p className="legal-p">
                If you do not have an account, delete your guest profile from inside the app (Me → Your data → Delete your data). You can also uninstall the app and email us
                {email ? (
                  <>
                    {' '}at <a className="legal-link" href={`mailto:${email}`}>{email}</a>
                  </>
                ) : null}
                {' '}for help.
              </p>
              {email && (
                <p className="legal-p">
                  Having trouble with this page? Write to{' '}
                  <a className="legal-link" href={`mailto:${email}`}>{email}</a>.
                </p>
              )}
            </div>

            <p className="del-helpline">
              If you are struggling right now,{' '}
              <a className="legal-link" href={`tel:${HELPLINE.number}`}>
                {HELPLINE.name} {HELPLINE.number}
              </a>{' '}
              is free, 24×7.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
