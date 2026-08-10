"use client";

import { useEffect, useState } from 'react';
import { apiClient } from '@/services/apiClient';
import { getStoredAuth } from '@/services/authService';
import type { ApiResponse } from '@/types/api';
import Link from 'next/link';

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const auth = getStoredAuth();
        const res = await apiClient<ApiResponse<any>>('/Admin/stats', { method: 'GET' }, auth?.token);
        setStats(res.data);
      } catch (err) {
        console.error("Failed to load admin stats", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const cards = stats ? [
    { label: 'Total Users', value: stats.totalUsers, icon: '👥', href: '/admin/users', color: 'text-blue-700 bg-blue-50' },
    { label: 'Total Businesses', value: stats.totalBusinesses, icon: '🏪', href: '/admin/analytics', color: 'text-green-700 bg-green-50' },
    { label: 'Active Subscriptions', value: stats.activeSubscriptions, icon: '💳', href: '/admin/payments', color: 'text-amber-700 bg-amber-50' },
    { label: 'Monthly Sub Revenue', value: `R${(stats.monthlySubscriptionRevenue || 0).toLocaleString()}`, icon: '💰', href: '/admin/payments', color: 'text-emerald-700 bg-emerald-50' },
    { label: 'Total Orders', value: stats.totalOrders, icon: '📦', href: '/admin/analytics', color: 'text-violet-700 bg-violet-50' },
    { label: 'Total Reviews', value: stats.totalReviews, icon: '⭐', href: '/admin/reviews', color: 'text-yellow-700 bg-yellow-50' },
    { label: 'Verified Businesses', value: stats.verifiedBusinesses, icon: '✅', href: '/admin/analytics', color: 'text-teal-700 bg-teal-50' },
    { label: 'Pending Verification', value: stats.pendingVerification, icon: '⏳', href: '/admin/analytics', color: 'text-orange-700 bg-orange-50' },
  ] : [];

  const subCards = stats ? [
    { label: 'Basic', value: stats.basicSubscriptions || 0, price: 'R99/mo', color: 'bg-stone-100 border-stone-300' },
    { label: 'Intermediate', value: stats.intermediateSubscriptions || 0, price: 'R199/mo', color: 'bg-green-50 border-green-300' },
    { label: 'Premium', value: stats.premiumSubscriptions || 0, price: 'R299/mo', color: 'bg-amber-50 border-amber-300' },
  ] : [];

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">Platform Overview</h1>
        <p className="text-stone-500">Real-time metrics across the MzansiMarketplace platform.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{Array(8).fill(0).map((_, i) => <div key={i} className="skeleton h-32 rounded-2xl" />)}</div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {cards.map(c => (
              <Link key={c.label} href={c.href} className="card bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${c.color}`}>{c.icon}</div>
                <p className="stat-number text-2xl">{c.value}</p>
                <p className="stat-label">{c.label}</p>
              </Link>
            ))}
          </div>

          {/* Subscription Breakdown */}
          <div className="card bg-white shadow-sm mb-8">
            <h2 className="text-lg font-bold text-stone-900 mb-4">Subscription Breakdown</h2>
            <div className="grid grid-cols-3 gap-4">
              {subCards.map(s => (
                <div key={s.label} className={`rounded-xl p-5 border-2 ${s.color}`}>
                  <p className="text-3xl font-extrabold text-stone-900">{s.value}</p>
                  <p className="font-semibold text-stone-700 mt-1">{s.label}</p>
                  <p className="text-sm text-stone-500">{s.price}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <p className="text-stone-600 font-medium">Monthly Recurring Revenue</p>
              <p className="text-2xl font-bold text-green-700">R{(stats?.monthlySubscriptionRevenue || 0).toLocaleString()}</p>
            </div>
          </div>

          {/* Quick Links */}
          <h2 className="text-lg font-bold text-stone-900 mb-4">Admin Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: 'Manage Users', href: '/admin/users', desc: 'View and manage all accounts', icon: '👥' },
              { label: 'Platform Analytics', href: '/admin/analytics', desc: 'Detailed business & revenue data', icon: '📊' },
              { label: 'Payment Ledger', href: '/admin/payments', desc: 'Subscription & order payments', icon: '💳' },
              { label: 'Review Moderation', href: '/admin/reviews', desc: 'Remove inappropriate reviews', icon: '⭐' },
              { label: 'Support Tickets', href: '/admin/support', desc: 'Respond to customer issues', icon: '🎧' },
            ].map(a => (
              <Link key={a.href} href={a.href} className="card bg-white hover:bg-stone-50 transition-all cursor-pointer p-5 shadow-sm">
                <div className="text-2xl mb-2">{a.icon}</div>
                <p className="font-semibold text-stone-900 text-sm mb-1">{a.label}</p>
                <p className="text-xs text-stone-500">{a.desc}</p>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
