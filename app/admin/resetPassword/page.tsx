'use client';

import { useState, useEffect } from 'react';
import { getAuth, verifyPasswordResetCode, confirmPasswordReset } from 'firebase/auth';
import { app } from '@/lib/firebase.config';
import { Lock, CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

type PageState = 'verifying' | 'ready' | 'success' | 'invalid';

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const oobCode = searchParams.get('oobCode') ?? '';

  const [pageState, setPageState] = useState<PageState>('verifying');
  const [email, setEmail] = useState('');

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  // Verify the oobCode from the URL on mount
  useEffect(() => {
    if (!oobCode) {
      setPageState('invalid');
      return;
    }
    const auth = getAuth(app);
    verifyPasswordResetCode(auth, oobCode)
      .then((emailFromCode) => {
        setEmail(emailFromCode);
        setPageState('ready');
      })
      .catch(() => {
        setPageState('invalid');
      });
  }, [oobCode]);

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setPasswordError('');

    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const auth = getAuth(app);
      await confirmPasswordReset(auth, oobCode, newPassword);
      setPageState('success');
    } catch (err) {
      const code = (err as { code?: string }).code;
      if (code === 'auth/expired-action-code') {
        setPasswordError('This reset link has expired. Please request a new one.');
      } else {
        setPasswordError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  // ---------- states ----------

  if (pageState === 'verifying') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-3">
          <div className="h-8 w-8 rounded-full border-2 border-purple-600 border-t-transparent animate-spin mx-auto" />
          <p className="text-sm text-gray-500">Verifying your reset link…</p>
        </div>
      </div>
    );
  }

  if (pageState === 'invalid') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md text-center bg-white rounded-2xl border border-gray-200 p-10 space-y-4">
          <XCircle className="h-12 w-12 text-red-400 mx-auto" />
          <h1 className="text-base font-medium text-gray-900">Link invalid or expired</h1>
          <p className="text-sm text-gray-500">
            This password reset link is no longer valid. Reset links expire after 1 hour.
          </p>
          <Link
            href="/forgot-password"
            className="inline-block mt-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 transition-colors"
          >
            Request a new link
          </Link>
        </div>
      </div>
    );
  }

  if (pageState === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md text-center bg-white rounded-2xl border border-gray-200 p-10 space-y-4">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
          <h1 className="text-base font-medium text-gray-900">Password updated!</h1>
          <p className="text-sm text-gray-500">
            Your password has been changed successfully. You can now sign in with your new password.
          </p>
          <Link
            href="/login"
            className="inline-block mt-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 transition-colors"
          >
            Go to login
          </Link>
        </div>
      </div>
    );
  }

  // pageState === 'ready'
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600 mb-4">
            <Lock className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-semibold text-gray-900">Set new password</h1>
          <p className="mt-1 text-sm text-gray-500">
            Resetting password for <span className="font-medium text-gray-700">{email}</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <form onSubmit={handleReset} className="space-y-5">
            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
                New password
              </label>
              <input
                id="newPassword"
                type="password"
                placeholder="Min. 6 characters"
                value={newPassword}
                onChange={(e) => { setNewPassword(e.target.value); setPasswordError(''); }}
                className={`block w-full rounded-lg border ${
                  passwordError ? 'border-red-300' : 'border-gray-300'
                } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                Confirm new password
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => { setConfirmPassword(e.target.value); setPasswordError(''); }}
                className={`block w-full rounded-lg border ${
                  passwordError ? 'border-red-300' : 'border-gray-300'
                } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
              />
              {passwordError && <p className="mt-1.5 text-sm text-red-600">{passwordError}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-purple-600 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 transition-colors disabled:opacity-60"
            >
              {loading ? 'Updating...' : 'Update password'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}