'use client';

import { useState } from 'react';
import { getAuth, updateEmail, updatePassword, updateProfile } from 'firebase/auth';
import { app } from '@/lib/firebase.config';
import { useAuth } from '@/lib/authContext';
import { toast } from 'sonner';
import { User, Mail, Lock, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

// ---------- reusable field ----------

function Field({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  hint,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
}) {
  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`block w-full rounded-lg border ${
          error ? 'border-red-300' : 'border-gray-300'
        } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {!error && hint && <p className="mt-1 text-sm text-gray-500">{hint}</p>}
    </div>
  );
}

// ---------- section card ----------

function SectionCard({
  icon: Icon,
  title,
  description,
  children,
  danger,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border bg-white ${
        danger ? 'border-red-200' : 'border-gray-200'
      }`}
    >
      <div
        className={`flex items-start gap-3 px-5 py-4 border-b ${
          danger ? 'border-red-200' : 'border-gray-200'
        }`}
      >
        <div
          className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg ${
            danger ? 'bg-red-50' : 'bg-purple-50'
          }`}
        >
          <Icon className={`h-4 w-4 ${danger ? 'text-red-500' : 'text-purple-600'}`} />
        </div>
        <div>
          <h2 className={`text-sm font-medium ${danger ? 'text-red-600' : 'text-gray-900'}`}>
            {title}
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        </div>
      </div>
      <div className="px-5 py-4 space-y-4">{children}</div>
    </div>
  );
}

// ---------- page ----------

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const auth = getAuth(app);
  const router = useRouter();

  // display name
  const [displayName, setDisplayName] = useState(user?.displayName ?? '');
  const [nameLoading, setNameLoading] = useState(false);

  // email
  const [email, setEmail] = useState(user?.email ?? '');
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailError, setEmailError] = useState('');

  // password
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // sign out
  const [signOutLoading, setSignOutLoading] = useState(false);

  // ---------- handlers ----------

  async function handleUpdateName() {
    if (!auth.currentUser) return;
    if (!displayName.trim()) {
      toast.error('Display name cannot be empty');
      return;
    }
    setNameLoading(true);
    try {
      await updateProfile(auth.currentUser, { displayName: displayName.trim() });
      toast.success('Display name updated');
    } catch (err) {
      toast.error(`Error: ${(err as Error).message}`);
    } finally {
      setNameLoading(false);
    }
  }

  async function handleUpdateEmail() {
    if (!auth.currentUser) return;
    setEmailError('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setEmailLoading(true);
    try {
      await updateEmail(auth.currentUser, email.trim());
      toast.success('Email updated');
    } catch (err) {
      const msg = (err as Error).message;
      // Firebase throws "requires-recent-login" if session is old
      if (msg.includes('requires-recent-login')) {
        setEmailError('Please sign out and sign back in before changing your email.');
      } else {
        setEmailError(msg);
      }
    } finally {
      setEmailLoading(false);
    }
  }

  async function handleUpdatePassword() {
    if (!auth.currentUser) return;
    setPasswordError('');
    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    setPasswordLoading(true);
    try {
      await updatePassword(auth.currentUser, newPassword);
      toast.success('Password updated');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      const msg = (err as Error).message;
      if (msg.includes('requires-recent-login')) {
        setPasswordError('Please sign out and sign back in before changing your password.');
      } else {
        setPasswordError(msg);
      }
    } finally {
      setPasswordLoading(false);
    }
  }

  async function handleSignOut() {
    setSignOutLoading(true);
    try {
      await logout();
      router.push('/admin/login');
    } catch (err) {
      toast.error(`Error signing out: ${(err as Error).message}`);
      setSignOutLoading(false);
    }
  }

  // ---------- render ----------

  // Avatar initials from display name or email
  const initials = (user?.displayName || user?.email || 'A')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="space-y-6 max-w-2xl">

      {/* Display name */}
      <SectionCard icon={User} title="Display name" description="Your name shown in the admin panel">
        <div className="flex items-center gap-4 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-700 font-medium text-base shrink-0">
            {initials}
          </div>
          <p className="text-sm text-gray-500">
            Signed in as <span className="font-medium text-gray-700">{user?.email}</span>
          </p>
        </div>
        <Field
          id="displayName"
          label="Display name"
          placeholder="e.g. Pastor Tayo"
          value={displayName}
          onChange={setDisplayName}
        />
        <div className="flex justify-end pt-1">
          <button
            onClick={handleUpdateName}
            disabled={nameLoading}
            className="rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 transition-colors disabled:opacity-60"
          >
            {nameLoading ? 'Saving...' : 'Save name'}
          </button>
        </div>
      </SectionCard>

      {/* Email */}
      <SectionCard icon={Mail} title="Email address" description="Used to sign in to the admin panel">
        <Field
          id="email"
          label="Email address"
          type="email"
          placeholder="admin@nccifako.org"
          value={email}
          onChange={(v) => { setEmail(v); setEmailError(''); }}
          error={emailError}
          hint="You may be asked to sign in again after changing your email"
        />
        <div className="flex justify-end pt-1">
          <button
            onClick={handleUpdateEmail}
            disabled={emailLoading}
            className="rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 transition-colors disabled:opacity-60"
          >
            {emailLoading ? 'Updating...' : 'Update email'}
          </button>
        </div>
      </SectionCard>

      {/* Password */}
      <SectionCard icon={Lock} title="Password" description="Choose a strong password of at least 6 characters">
        <Field
          id="newPassword"
          label="New password"
          type="password"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(v) => { setNewPassword(v); setPasswordError(''); }}
        />
        <Field
          id="confirmPassword"
          label="Confirm new password"
          type="password"
          placeholder="Re-enter new password"
          value={confirmPassword}
          onChange={(v) => { setConfirmPassword(v); setPasswordError(''); }}
          error={passwordError}
        />
        <div className="flex justify-end pt-1">
          <button
            onClick={handleUpdatePassword}
            disabled={passwordLoading}
            className="rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 transition-colors disabled:opacity-60"
          >
            {passwordLoading ? 'Updating...' : 'Update password'}
          </button>
        </div>
      </SectionCard>

      {/* Sign out */}
      <SectionCard
        icon={LogOut}
        title="Sign out"
        description="End your current admin session"
        danger
      >
        <p className="text-sm text-gray-600">
          You'll be redirected to the login page. Any unsaved changes will be lost.
        </p>
        <div className="flex justify-end pt-1">
          <button
            onClick={handleSignOut}
            disabled={signOutLoading}
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 transition-colors disabled:opacity-60"
          >
            {signOutLoading ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      </SectionCard>

    </div>
  );
}