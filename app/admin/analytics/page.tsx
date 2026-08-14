"use client";
import { useEffect, useState } from 'react';
import { apiClient } from '@/services/apiClient';
import { getStoredAuth } from '@/services/authService';
import type { ApiResponse } from '@/types/api';

type Business = { id: string; name: string; city?: string; province?: string; subscriptionTier?: string; rating?: number; isVerified?: boolean; verificationStatus?: string; isFeatured?: boolean; reviewCount?: number; viewCount?: number };
type Stats = { totalUsers?: number; totalBusinesses?: number; totalRevenue?: number; activeSubscriptions?: number; basicCount?: number; intermediateCount?: number; premiumCount?: number };

const TIER_COLORS: Record<string, string> = { Premium: 'bg-yellow-100 text-yellow-800', Intermediate: 'bg-emerald-100 text-emerald-800', Basic: 'bg-stone-100 text-stone-700' };
const PROVINCES = ['All', 'Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape', 'Limpopo', 'Mpumalanga', 'Free State', 'North West', 'Northern Cape'];

export default function AdminAnalyticsPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [province, setProvince] = useState('All');
  const [tierFilter, setTierFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      const auth = getStoredAuth();
      const [bizRes, statsRes] = await Promise.all([
        apiClient<ApiResponse<Business[]>>('/Admin/businesses', { method: 'GET' }, auth?.token).catch(() => ({ data: [] as Business[] })),
        apiClient<ApiResponse<Stats>>('/Admin/stats', { method: 'GET' }, auth?.token).catch(() => ({ data: {} as Stats })),
      ]);
      setBusinesses((bizRes as any).data || []);
      setStats((statsRes as any).data || null);
      setLoading(false);
    }
    load();
  }, []);

  async function handleVerify(id: string, approve: boolean) {
    const auth = getStoredAuth();
    await apiClient<ApiResponse<unknown>>(`/Admin/businesses/${id}/verify`, { method: 'PUT', body: JSON.stringify({ approved: approve }) }, auth?.token);
    setBusinesses(prev => prev.map(b => b.id === id ? { ...b, isVerified: approve, verificationStatus: approve ? 'Verified' : 'Rejected' } : b));
  }

  const filtered = businesses.filter(b => {
    const matchesProvince = province === 'All' || b.province === province;
    const matchesTier = tierFilter === 'All' || (b.subscriptionTier || 'Basic') === tierFilter;
    const matchesSearch = !search || b.name.toLowerCase().includes(search.toLowerCase()) || b.city?.toLowerCase().includes(search.toLowerCase());
    return matchesProvince && matchesTier && matchesSearch;
  });

  const verifiedCount = businesses.filter(b => b.isVerified).length;
  const pendingCount = businesses.filter(b => b.verificationStatus === 'Pending').length;

  // Province distribution
  const provinceData = PROVINCES.slice(1).map(p => ({ province: p, count: businesses.filter(b => b.province === p).length })).sort((a, b) => b.count - a.count).slice(0, 6);
  const maxCount = Math.max(...provinceData.map(p => p.count), 1);

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">Platform Analytics</h1>
        <p className="text-stone-500">Business directory insights, subscription breakdown, and geographic distribution.</p>
      </div>

      {/* Primary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Businesses', value: businesses.length, icon: '🏢', color: 'text-stone-900' },
          { label: 'Verified Businesses', value: verifiedCount, icon: '✅', color: 'text-emerald-700' },
          { label: 'Pending Verification', value: pendingCount, icon: '⏳', color: 'text-yellow-700' },
          { label: 'Active Subscriptions', value: stats?.activeSubscriptions ?? businesses.length, icon: '💳', color: 'text-blue-700' },
        ].map(s => (
          <div key={s.label} className="card bg-white shadow-sm p-5">
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className={`text-3xl font-extrabold ${s.color}`}>{loading ? '—' : s.value}</p>
            <p className="text-xs text-stone-400 uppercase tracking-wider mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Subscription Breakdown & Province Distribution */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Tier Breakdown */}
        <div className="card bg-white shadow-sm p-6">
          <h2 className="font-bold text-stone-900 mb-4">Subscription Tier Breakdown</h2>
          <div className="space-y-3">
            {[
              { tier: 'Premium', count: businesses.filter(b => b.subscriptionTier === 'Premium').length, color: 'bg-yellow-400', textColor: 'text-yellow-700' },
              { tier: 'Intermediate', count: businesses.filter(b => b.subscriptionTier === 'Intermediate').length, color: 'bg-emerald-400', textColor: 'text-emerald-700' },
              { tier: 'Basic', count: businesses.filter(b => !b.subscriptionTier || b.subscriptionTier === 'Basic').length, color: 'bg-stone-300', textColor: 'text-stone-700' },
            ].map(t => (
              <div key={t.tier}>
                <div className="flex justify-between text-sm mb-1">
                  <span className={`font-semibold ${t.textColor}`}>{t.tier}</span>
                  <span className="text-stone-500">{t.count} businesses</span>
                </div>
                <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
                  <div className={`h-full ${t.color} rounded-full transition-all duration-700`}
                    style={{ width: `${businesses.length ? (t.count / businesses.length * 100) : 0}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Province Distribution */}
        <div className="card bg-white shadow-sm p-6">
          <h2 className="font-bold text-stone-900 mb-4">Top Provinces by Listings</h2>
          <div className="space-y-2">
            {provinceData.map(p => (
              <div key={p.province} className="flex items-center gap-3">
                <span className="text-xs text-stone-500 w-32 truncate">{p.province}</span>
                <div className="flex-1 h-3 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
                    style={{ width: `${p.count / maxCount * 100}%` }} />
                </div>
                <span className="text-xs font-bold text-stone-700 w-6">{p.count}</span>
              </div>
            ))}
            {provinceData.every(p => p.count === 0) && <p className="text-sm text-stone-400">Province data not yet available.</p>}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card bg-white shadow-sm p-4 mb-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <input className="input flex-1" placeholder="Search businesses…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="input w-auto" value={province} onChange={e => setProvince(e.target.value)}>
          {PROVINCES.map(p => <option key={p}>{p}</option>)}
        </select>
        <div className="flex gap-2">
          {['All', 'Basic', 'Intermediate', 'Premium'].map(t => (
            <button key={t} onClick={() => setTierFilter(t)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${tierFilter === t ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Business Directory Table */}
      {loading ? (
        <div className="skeleton h-64 rounded-2xl" />
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Business</th>
                <th>Location</th>
                <th>Tier</th>
                <th>Rating</th>
                <th>Views</th>
                <th>Verification</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id} className="hover:bg-stone-50 transition-colors">
                  <td className="font-semibold text-stone-900">{b.name}</td>
                  <td className="text-stone-500 text-sm">{[b.city, b.province].filter(Boolean).join(', ') || '—'}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${TIER_COLORS[b.subscriptionTier || 'Basic']}`}>
                      {b.subscriptionTier || 'Basic'}
                    </span>
                  </td>
                  <td className="text-sm font-medium">★ {b.rating?.toFixed(1) || '—'}</td>
                  <td className="text-sm text-stone-500">{b.viewCount?.toLocaleString() || '—'}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${b.isVerified ? 'bg-emerald-100 text-emerald-700' : b.verificationStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-stone-100 text-stone-600'}`}>
                      {b.isVerified ? '✓ Verified' : b.verificationStatus || 'Unverified'}
                    </span>
                  </td>
                  <td>
                    {!b.isVerified && (
                      <div className="flex gap-2">
                        <button onClick={() => handleVerify(b.id, true)} className="text-xs text-emerald-600 hover:underline font-medium">Verify</button>
                        {b.verificationStatus !== 'Rejected' && (
                          <button onClick={() => handleVerify(b.id, false)} className="text-xs text-red-500 hover:underline font-medium">Reject</button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="text-center py-16 text-stone-400"><p className="text-4xl mb-3">🔍</p><p>No businesses match your filters.</p></div>}
        </div>
      )}
    </div>
  );
}
