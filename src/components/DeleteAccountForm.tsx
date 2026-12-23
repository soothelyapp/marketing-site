'use client';

import { useEffect, useRef, useState } from 'react';

type Step = 'email' | 'code' | 'done';

const SENT_MESSAGE =
  'If that email has a Soothely account, we have sent a 6-digit code to it. It expires soon.';
const RESENT_MESSAGE =
  'If that email has a Soothely account, we have sent a new 6-digit code to it. It expires soon.';
const RATE_LIMITED_MESSAGE = 'Too many tries. Wait a few minutes and try again.';
const UNAVAILABLE_MESSAGE = 'We couldn’t reach Soothely. Try again in a minute, or email us.';
const INVALID_EMAIL_MESSAGE = 'That email doesn’t look right.';
const INVALID_CODE_FALLBACK = 'That code is wrong or has expired. Ask for a new one.';

export function DeleteAccountForm({ contactEmail }: { contactEmail: string }) {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [code, setCode] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showEmailLink, setShowEmailLink] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const codeRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const focusEmailOnStep = useRef(false);

  useEffect(() => {
    if (step === 'code') {
      codeRef.current?.focus();
    } else if (step === 'done') {
      doneRef.current?.focus({ preventScroll: true });
    } else if (step === 'email' && focusEmailOnStep.current) {
      focusEmailOnStep.current = false;
      emailRef.current?.focus();
    }
  }, [step]);

  async function requestCode(isResend: boolean) {
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError(INVALID_EMAIL_MESSAGE);
      setShowEmailLink(false);
      emailRef.current?.focus();
      return;
    }

    setSending(true);
    setError(null);
    setShowEmailLink(false);
    if (isResend) setStatus(null);

    try {
      const res = await fetch('/api/account-deletion/request', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: trimmed, website: website.trim() }),
      });
      if (res.status === 202 || res.status === 200) {
        setEmail(trimmed);
        if (!isResend) {
          setCode('');
          setConfirmed(false);
          setStep('code');
        }
        setStatus(isResend ? RESENT_MESSAGE : SENT_MESSAGE);
        return;
      }
      if (res.status === 400) {
        setError(INVALID_EMAIL_MESSAGE);
        return;
      }
      if (res.status === 429) {
        setError(RATE_LIMITED_MESSAGE);
        return;
      }
      setError(UNAVAILABLE_MESSAGE);
      setShowEmailLink(true);
    } catch {
      setError(UNAVAILABLE_MESSAGE);
      setShowEmailLink(true);
    } finally {
      setSending(false);
    }
  }

  function handleRequestSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    void requestCode(false);
  }

  async function handleConfirmSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const cleanCode = code.trim();
    if (!/^\d{6}$/.test(cleanCode)) {
      setError('Enter the 6-digit code from your email.');
      setShowEmailLink(false);
      codeRef.current?.focus();
      return;
    }
    if (!confirmed) {
      setError('Tick the box to confirm you understand this can’t be undone.');
      setShowEmailLink(false);
      return;
    }

    setSending(true);
    setError(null);
    setShowEmailLink(false);

    try {
      const res = await fetch('/api/account-deletion/confirm', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), code: cleanCode }),
      });
      if (res.status === 200) {
        setStep('done');
        setStatus(null);
        return;
      }
      if (res.status === 400) {
        let message = INVALID_CODE_FALLBACK;
        try {
          const data = (await res.json()) as { message?: unknown };
          if (typeof data?.message === 'string' && data.message.trim()) {
            message = data.message.trim();
          }
        } catch {
          message = INVALID_CODE_FALLBACK;
        }
        setError(message);
        codeRef.current?.focus();
        return;
      }
      if (res.status === 429) {
        setError(RATE_LIMITED_MESSAGE);
        return;
      }
      setError(UNAVAILABLE_MESSAGE);
      setShowEmailLink(true);
    } catch {
      setError(UNAVAILABLE_MESSAGE);
      setShowEmailLink(true);
    } finally {
      setSending(false);
    }
  }

  function handleChangeEmail() {
    focusEmailOnStep.current = true;
    setStep('email');
    setCode('');
    setConfirmed(false);
    setStatus(null);
    setError(null);
    setShowEmailLink(false);
  }

  if (step === 'done') {
    return (
      <div className="del-card del-done" role="status" aria-live="polite" tabIndex={-1} ref={doneRef}>
        <h2 className="del-card-h">Account deleted</h2>
        <p className="del-p">Your account is deleted. We’ve sent a confirmation email.</p>
      </div>
    );
  }

  if (step === 'code') {
    return (
      <div className="del-card">
        <h2 className="del-card-h">Step 2: Enter your code</h2>
        <div className="del-status" role="status" aria-live="polite">
          {status}
        </div>
        <p className="del-sub">
          Email: <strong>{email}</strong>{' '}
          <button
            type="button"
            className="del-link-btn"
            onClick={handleChangeEmail}
            disabled={sending}
          >
            Use a different email
          </button>
        </p>

        <form className="del-form" onSubmit={handleConfirmSubmit} noValidate>
          <div className="del-field">
            <label htmlFor="del-code" className="del-label">6-digit code</label>
            <input
              ref={codeRef}
              id="del-code"
              name="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              pattern="[0-9]{6}"
              required
              placeholder="000000"
              value={code}
              readOnly={sending}
              className="del-input del-input-code"
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                if (error) {
                  setError(null);
                  setShowEmailLink(false);
                }
              }}
            />
          </div>

          <label htmlFor="del-confirm" className="del-check">
            <input
              id="del-confirm"
              type="checkbox"
              checked={confirmed}
              disabled={sending}
              onChange={(e) => {
                setConfirmed(e.target.checked);
                if (error) {
                  setError(null);
                  setShowEmailLink(false);
                }
              }}
            />
            <span>I understand this deletes my account and can’t be undone</span>
          </label>

          <div className="del-error-slot" role="alert" aria-live="assertive">
            {error && (
              <p className="su-err">
                {error}
                {showEmailLink && contactEmail && (
                  <>
                    {' '}
                    <a className="legal-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>
                  </>
                )}
              </p>
            )}
          </div>

          <div className="del-actions">
            <button
              className="del-btn-danger"
              type="submit"
              disabled={sending || !confirmed}
              aria-busy={sending}
            >
              {sending ? 'Deleting…' : 'Delete my account'}
            </button>
            <button
              type="button"
              className="del-link-btn"
              onClick={() => void requestCode(true)}
              disabled={sending}
            >
              Send a new code
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="del-card">
      <h2 className="del-card-h">Step 1: Confirm your email</h2>
      <p className="del-sub">Enter the email address for your Soothely account. We’ll send a 6-digit code to verify it is you.</p>

      <form className="del-form" onSubmit={handleRequestSubmit} noValidate>
        <div className="del-field">
          <label htmlFor="del-email" className="del-label">Email address</label>
          <input
            ref={emailRef}
            id="del-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            readOnly={sending}
            className="del-input"
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) {
                setError(null);
                setShowEmailLink(false);
              }
            }}
          />
        </div>

        <div className="hp" aria-hidden="true">
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="del-error-slot" role="alert" aria-live="assertive">
          {error && (
            <p className="su-err">
              {error}
              {showEmailLink && contactEmail && (
                <>
                  {' '}
                  <a className="legal-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </>
              )}
            </p>
          )}
        </div>

        <div className="del-actions">
          <button
            className="btn del-btn"
            type="submit"
            disabled={sending}
            aria-busy={sending}
          >
            {sending ? 'Sending…' : 'Send code'}
          </button>
        </div>
      </form>
    </div>
  );
}
