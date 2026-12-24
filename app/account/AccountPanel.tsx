'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { FirebaseError } from 'firebase/app';
import {
  connectAuthEmulator, createUserWithEmailAndPassword, getAuth, onAuthStateChanged,
  reload, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword,
  signOut, type Auth, type User,
} from 'firebase/auth';
import { ArrowRight, CircleUserRound, Eye, EyeOff } from 'lucide-react';
import { useTranslation } from '@/components/Locale';
import LabProgress from '@/components/interactive/LabProgress';
import PageIntro from '@/components/sections/PageIntro';
import { app } from '@/lib/firebase';

type Mode = 'signin' | 'signup' | 'reset';

const labels: Record<Mode, string> = {
  signin: 'Sign in',
  signup: 'Create account',
  reset: 'Send reset email',
};
const resetMessage = 'If an account exists for that email, a password reset link is on its way.';

function authMessage(error: unknown, mode: Mode) {
  const code = error instanceof FirebaseError ? error.code : '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/user-disabled':
      return 'The email or password is incorrect.';
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/email-already-in-use':
      return 'Could not create an account with that email. Try signing in or resetting your password.';
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements':
      return 'Choose a stronger password. Use at least six characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a moment before trying again.';
    case 'auth/network-request-failed':
      return 'The account service could not be reached. Check your connection and try again.';
    case 'auth/operation-not-allowed':
    case 'auth/configuration-not-found':
      return 'Email sign-in is currently unavailable.';
    default:
      return mode === 'reset' ? 'Could not request a reset email. Try again.' : 'The account request could not be completed. Try again.';
  }
}

export default function AccountPanel() {
  const t = useTranslation();
  const authRef = useRef<Auth | null>(null);
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [verified, setVerified] = useState(false);
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    try {
      const auth = getAuth(app);
      const emulator = process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL;
      if (emulator && !auth.emulatorConfig && ['localhost', '127.0.0.1'].includes(window.location.hostname)) {
        connectAuthEmulator(auth, emulator, { disableWarnings: true });
      }
      authRef.current = auth;
      return onAuthStateChanged(auth, current => {
        setUser(current);
        setVerified(current?.emailVerified ?? false);
        setReady(true);
      }, () => {
        setError('The account service could not be reached. Check your connection and try again.');
        setReady(true);
      });
    } catch {
      setError('Email sign-in is currently unavailable.');
      setReady(true);
    }
  }, []);

  function changeMode(next: Mode) {
    setMode(next);
    setPassword('');
    setConfirm('');
    setShowPassword(false);
    setError('');
    setNotice('');
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const auth = authRef.current;
    if (!auth || busy) return;
    setNotice('');
    setError('');
    if (mode === 'signup' && password !== confirm) {
      setError('The passwords do not match.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'reset') {
        try {
          await sendPasswordResetEmail(auth, email.trim());
        } catch (error) {
          if (!(error instanceof FirebaseError) || error.code !== 'auth/user-not-found') throw error;
        }
        setNotice(resetMessage);
      } else if (mode === 'signup') {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        setPassword('');
        setConfirm('');
        try {
          await sendEmailVerification(credential.user);
          setNotice('Account created. Check your email for a verification link.');
        } catch {
          setNotice('Account created. Use Send verification email below to verify your email.');
        }
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        setPassword('');
      }
    } catch (error) {
      setError(authMessage(error, mode));
    } finally {
      setBusy(false);
    }
  }

  async function manageAccount(action: 'send' | 'refresh' | 'signout') {
    const auth = authRef.current;
    const current = auth?.currentUser;
    if (!auth || !current || busy) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      if (action === 'signout') {
        await signOut(auth);
        changeMode('signin');
        setEmail('');
        setNotice('You have signed out.');
      } else if (action === 'send') {
        await sendEmailVerification(current);
        setNotice('Check your email for a verification link.');
      } else {
        await reload(current);
        setVerified(current.emailVerified);
        setNotice(current.emailVerified ? 'Your email is verified.' : 'Your email has not been verified yet.');
      }
    } catch (error) {
      setError(authMessage(error, 'signin'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="wrap page-frame">
      <PageIntro compact kicker={<><CircleUserRound size={17} aria-hidden="true" />{t('Studio account')}</>}
        title="Your studio account" description="Sign in with your email to manage your account and return to the labs." />
      <section className="studio-panel account-panel" aria-busy={busy}>
        <h2>{t(user ? 'Account details' : mode === 'reset' ? 'Reset your password' : labels[mode])}</h2>
        {!ready && <p role="status">{t('Checking your session…')}</p>}
        {ready && user && (
          <div className="account-details">
            <dl>
              <dt>{t('Email address')}</dt><dd>{user.email}</dd>
              <dt>{t('Email status')}</dt><dd>{t(verified ? 'Verified' : 'Awaiting verification')}</dd>
            </dl>
            <div className="account-actions">
              {!verified && (
                <>
                  <button type="button" className="button secondary" disabled={busy} onClick={() => void manageAccount('send')}>{t('Send verification email')}</button>
                  <button type="button" className="button quiet" disabled={busy} onClick={() => void manageAccount('refresh')}>{t('Check verification')}</button>
                </>
              )}
              <button type="button" className="button quiet" disabled={busy} onClick={() => void manageAccount('signout')}>{t('Sign out')}</button>
            </div>
          </div>
        )}
        {ready && !user && authRef.current && (
          <>
            {mode !== 'reset' && (
              <div className="segmented account-modes" role="group" aria-label={t('Account options')}>
                <button type="button" aria-pressed={mode === 'signin'} disabled={busy} onClick={() => changeMode('signin')}>{t('Sign in')}</button>
                <button type="button" aria-pressed={mode === 'signup'} disabled={busy} onClick={() => changeMode('signup')}>{t('Create account')}</button>
              </div>
            )}
            <form className="account-form" onSubmit={submit}>
              <label>{t('Email address')}
                <input type="email" name="email" autoComplete="username" required value={email}
                  onChange={event => setEmail(event.target.value)} disabled={busy} />
              </label>
              {mode !== 'reset' && (
                <>
                  <label htmlFor="account-password">{t('Password')}</label>
                  <div className="account-password">
                    <input id="account-password" name="password" type={showPassword ? 'text' : 'password'}
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required
                      minLength={mode === 'signup' ? 6 : undefined}
                      value={password} onChange={event => setPassword(event.target.value)} disabled={busy} />
                    <button type="button" className="button quiet" aria-label={t(showPassword ? 'Hide password' : 'Show password')}
                      onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                    </button>
                  </div>
                </>
              )}
              {mode === 'signup' && (
                <label>{t('Confirm password')}
                  <input type="password" name="confirm" autoComplete="new-password" required value={confirm}
                    onChange={event => setConfirm(event.target.value)} disabled={busy} />
                </label>
              )}
              <div className="account-actions">
                <button type="submit" className="button primary" disabled={busy}>
                  {t(busy ? 'Please wait…' : labels[mode])}<ArrowRight size={16} aria-hidden="true" />
                </button>
                {mode !== 'signup' && (
                  <button type="button" className="button quiet" disabled={busy} onClick={() => changeMode(mode === 'reset' ? 'signin' : 'reset')}>
                    {t(mode === 'reset' ? 'Back to sign in' : 'Forgot password?')}
                  </button>
                )}
              </div>
            </form>
          </>
        )}
        {error && <p className="account-feedback" role="alert">{t(error)}</p>}
        {notice && <p className="account-feedback" role="status">{t(notice)}</p>}
      </section>
      {user && (
        <>
          <p className="account-device-note">{t('Lab progress shown here is saved in this browser.')}</p>
          <LabProgress />
          <div className="account-actions">
            <Link className="button quiet" href="/passport">{t('Open your heritage passport')}</Link>
            <Link className="button quiet" href="/archive">{t('Browse the archive')}</Link>
          </div>
        </>
      )}
    </div>
  );
}
