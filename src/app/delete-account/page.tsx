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
              You can delete your account in the app (Settings → Your data → Delete account) or right here without the app.
            </p>
          </header>

          <div className="del-body">
            <div className="del-info">
              <h2 className="legal-h2">What gets deleted</h2>
              <p className="legal-p">
                Deleting your account removes the data linked to it: your email address, password hash or Google account link, sign-in timestamps, onboarding answers and preferences (optional name, gender, age range, goal, tone, voice, colour theme, what helps you, music and reminder settings, and your 18+ confirmation time), check-ins, finished practices, walks, reads, saved favourites, push notification token, and privacy choices record.
              </p>
              <p className="legal-p">
                <strong>What stays:</strong> only an anonymous note that a deletion happened. As noted in our privacy policy, security records and app-open dates expire after 400 days, and one-time email codes are deleted after 1 day.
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
                If you do not have an account, delete your guest profile from inside the app (Settings → Your data → Delete your data). You can also uninstall the app and email us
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
