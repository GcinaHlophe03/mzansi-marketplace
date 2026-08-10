"use client";

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AccountPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'profile' | 'security'>('profile');
  const [saved, setSaved] = useState(false);

  // Local editable state (read-only for now — full PUT endpoint would hook in here)
  const [form, setForm] = useState({
    username: user?.username || '',
    email: user?.email || '',
  });

  if (!user) {
    return (
      <main className="min-h-screen bg-background py-20 flex items-center justify-center">
        <div className="card max-w-md w-full text-center p-10 shadow-lg">
          <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
          <p className="text-stone-600 mb-6">You need to be signed in to view your account.</p>
          <Link href="/login" className="btn btn-primary">Sign In</Link>
        </div>
      </main>
    );
  }

  function handleLogout() {
    logout();
    router.push('/');
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire to PUT /api/User endpoint
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const roleBadge = (role: string) => {
    if (role === 'Admin') return <span className="badge badge-gold">Admin</span>;
    if (role === 'BusinessOwner') return <span className="badge badge-green">Business Owner</span>;
    return <span className="badge badge-gray">Customer</span>;
  };

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container max-w-3xl">
        {/* Header */}
        <div className="card bg-white shadow-lg mb-8 p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-green-700 text-white flex items-center justify-center text-3xl font-bold shadow-md flex-shrink-0">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-stone-900">{user.username}</h1>
                {roleBadge(user.role)}
              </div>
              <p className="text-stone-500">{user.email}</p>
              <p className="text-xs text-stone-400 mt-1">User ID: {user.userId?.slice(0, 8)}…</p>
            </div>
            <button onClick={handleLogout} className="btn border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 self-start sm:self-center">
              <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </button>
          </div>
        </div>

        {/* Quick Links */}
        {user.role === 'BusinessOwner' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'My Dashboard', href: '/dashboard', icon: '📊' },
              { label: 'My Bookings', href: '/bookings', icon: '📅' },
              { label: 'Messages', href: '/messages', icon: '💬' },
              { label: 'Favorites', href: '/favorites', icon: '❤️' },
            ].map(link => (
              <Link key={link.href} href={link.href} className="card bg-white hover:bg-green-50 hover:border-green-200 transition-all text-center p-4 cursor-pointer">
                <div className="text-2xl mb-2">{link.icon}</div>
                <p className="text-sm font-semibold text-stone-700">{link.label}</p>
              </Link>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <div className="flex border-b border-border">
            {(['profile', 'security'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-semibold capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-green-700 border-b-2 border-green-600 bg-green-50'
                    : 'text-stone-500 hover:text-stone-700 hover:bg-stone-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-8">
            {activeTab === 'profile' && (
              <form onSubmit={handleSave} className="space-y-6 max-w-lg">
                <div>
                  <label className="label" htmlFor="acc-username">Username / Display Name</label>
                  <input
                    id="acc-username"
                    className="input"
                    type="text"
                    value={form.username}
                    onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="acc-email">Email Address</label>
                  <input
                    id="acc-email"
                    className="input"
                    type="email"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="label">Account Role</label>
                  <div className="input bg-stone-50 text-stone-600 cursor-not-allowed flex items-center gap-2">
                    {roleBadge(user.role)}
                    <span>{user.role}</span>
                  </div>
                  <p className="text-xs text-stone-400 mt-1">Contact support to change your account type.</p>
                </div>

                {saved && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Profile saved successfully!
                  </div>
                )}

                <button type="submit" className="btn btn-primary shadow-md">
                  Save Changes
                </button>
              </form>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6 max-w-lg">
                <div>
                  <h3 className="text-lg font-bold text-stone-900 mb-1">Change Password</h3>
                  <p className="text-stone-500 text-sm mb-5">Keep your account secure with a strong password.</p>

                  <div className="space-y-4">
                    <div>
                      <label className="label" htmlFor="cur-pass">Current Password</label>
                      <input id="cur-pass" type="password" className="input" placeholder="Enter current password" />
                    </div>
                    <div>
                      <label className="label" htmlFor="new-pass">New Password</label>
                      <input id="new-pass" type="password" className="input" placeholder="At least 8 characters" minLength={8} />
                    </div>
                    <div>
                      <label className="label" htmlFor="conf-pass">Confirm New Password</label>
                      <input id="conf-pass" type="password" className="input" placeholder="Repeat new password" />
                    </div>
                    <button className="btn btn-primary shadow-md">
                      Update Password
                    </button>
                  </div>
                </div>

                <div className="divider"></div>

                <div>
                  <h3 className="text-lg font-bold text-red-600 mb-1">Danger Zone</h3>
                  <p className="text-stone-500 text-sm mb-4">Permanently delete your account and all associated data.</p>
                  <button className="btn border border-red-200 text-red-600 hover:bg-red-50">
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
