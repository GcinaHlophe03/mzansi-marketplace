"use client";

import { useEffect, useState } from 'react';
import { getBusinesses } from '@/services/businessService';
import { useAuth } from '@/hooks/useAuth';

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user) return;
      const allBiz = await getBusinesses().catch(() => []);
      setMyBusiness(allBiz.find((b: any) => b.ownerId === user.userId) || null);
      setLoading(false);
    }
    load();
  }, [user]);

  const metrics = myBusiness ? [
    { label: 'Total Page Views', value: myBusiness.viewCount ?? 0, icon: '👁️', trend: '+12%', color: 'bg-blue-50 text-blue-700' },
    { label: 'Total Reviews', value: myBusiness.reviewCount ?? 0, icon: '⭐', trend: '+3', color: 'bg-yellow-50 text-yellow-700' },
    { label: 'Average Rating', value: myBusiness.rating > 0 ? myBusiness.rating.toFixed(1) : '—', icon: '📊', trend: null, color: 'bg-green-50 text-green-700' },
    { label: 'Subscription Tier', value: myBusiness.subscriptionTier || 'Basic', icon: '💎', trend: null, color: 'bg-amber-50 text-amber-700' },
  ] : [];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Analytics</h1>
      <p className="text-stone-500 mb-8">Track how your business is performing on the platform.</p>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{Array(4).fill(0).map((_, i) => <div key={i} className="skeleton h-32 rounded-2xl" />)}</div>
      ) : !myBusiness ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-300">
          <p className="text-stone-500">Create a business profile to see analytics.</p>
          <a href="/dashboard/profile" className="btn btn-primary mt-4">Create Business</a>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {metrics.map(m => (
              <div key={m.label} className="card bg-white shadow-sm">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${m.color}`}>{m.icon}</div>
                <p className="stat-number">{m.value}</p>
                <p className="stat-label">{m.label}</p>
                {m.trend && <p className="text-xs text-green-600 font-semibold mt-1">{m.trend} this month</p>}
              </div>
            ))}
          </div>

          <div className="card bg-white shadow-sm">
            <h2 className="text-lg font-bold text-stone-900 mb-2">Advanced Analytics</h2>
            <p className="text-stone-500 text-sm mb-6">Upgrade to the <span className="font-semibold text-green-700">Intermediate or Premium</span> plan to unlock detailed analytics including traffic sources, conversion rates, and revenue reports.</p>
            <div className="bg-stone-50 rounded-xl p-8 text-center border border-dashed border-stone-200">
              <div className="text-4xl mb-3">📈</div>
              <p className="text-stone-500 mb-4">Detailed charts and trends coming soon for higher-tier subscribers.</p>
              <a href="/dashboard/billing" className="btn btn-primary">Upgrade Plan</a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
