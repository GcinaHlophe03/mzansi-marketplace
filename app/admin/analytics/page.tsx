"use client";
import { useEffect, useState } from 'react';
import { apiClient } from '@/services/apiClient';
import { getStoredAuth } from '@/services/authService';
import type { ApiResponse } from '@/types/api';

export default function AdminAnalyticsPage() {
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const auth = getStoredAuth();
      const [bizRes, statsRes] = await Promise.all([
        apiClient<ApiResponse<any[]>>('/Admin/businesses', { method: 'GET' }, auth?.token),
        apiClient<ApiResponse<any>>('/Admin/stats', { method: 'GET' }, auth?.token),
      ]);
      setBusinesses(bizRes.data || []);
      setStats(statsRes.data || null);
      setLoading(false);
    }
    load().catch(console.error);
  }, []);

  async function handleVerify(id: string, approve: boolean) {
    const auth = getStoredAuth();
    await apiClient<ApiResponse<any>>(`/Admin/businesses/${id}/verify`, {
      method: 'PUT', body: JSON.stringify({ approved: approve }),
    }, auth?.token);
    setBusinesses(prev => prev.map(b => b.id === id ? { ...b, isVerified: approve, verificationStatus: approve ? 'Verified' : 'Rejected' } : b));
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Platform Analytics</h1>
      <p className="text-stone-500 mb-8">Business directory and verification management.</p>

      {loading ? (
        <div className="skeleton h-64 rounded-2xl" />
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Businesses', value: businesses.length },
              { label: 'Verified', value: businesses.filter(b => b.isVerified).length },
              { label: 'Pending Verification', value: businesses.filter(b => b.verificationStatus === 'Pending').length },
              { label: 'Featured', value: businesses.filter(b => b.isFeatured).length },
            ].map(c => (
              <div key={c.label} className="card bg-white shadow-sm">
                <p className="stat-number text-2xl">{c.value}</p>
                <p className="stat-label">{c.label}</p>
              </div>
            ))}
          </div>

          <div className="card bg-white shadow-sm p-0 overflow-hidden">
            <table className="table">
              <thead>
                <tr>
                  <th>Business</th>
                  <th>Location</th>
                  <th>Tier</th>
                  <th>Rating</th>
                  <th>Verification</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {businesses.map((b: any) => (
                  <tr key={b.id}>
                    <td className="font-semibold text-stone-900">{b.name}</td>
                    <td className="text-stone-500 text-sm">{[b.city, b.province].filter(Boolean).join(', ')}</td>
                    <td><span className={`badge text-xs ${b.subscriptionTier === 'Premium' ? 'badge-gold' : b.subscriptionTier === 'Intermediate' ? 'badge-green' : 'badge-gray'}`}>{b.subscriptionTier || 'Basic'}</span></td>
                    <td className="text-stone-900">★ {b.rating?.toFixed(1) || '—'}</td>
                    <td>
                      <span className={`badge text-xs ${b.isVerified ? 'badge-green' : b.verificationStatus === 'Pending' ? 'badge-gold' : 'badge-gray'}`}>
                        {b.isVerified ? '✓ Verified' : b.verificationStatus || 'Unverified'}
                      </span>
                    </td>
                    <td>
                      {!b.isVerified && (
                        <div className="flex gap-2">
                          <button onClick={() => handleVerify(b.id, true)} className="btn btn-sm bg-green-50 text-green-700 border border-green-200 hover:bg-green-600 hover:text-white">Verify</button>
                          {b.verificationStatus !== 'Rejected' && (
                            <button onClick={() => handleVerify(b.id, false)} className="btn btn-sm bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white">Reject</button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
