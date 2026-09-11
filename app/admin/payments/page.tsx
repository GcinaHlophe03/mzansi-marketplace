"use client";
import { useEffect, useState } from 'react';
import { apiClient } from '@/services/apiClient';
import { getStoredAuth } from '@/services/authService';
import type { ApiResponse } from '@/types/api';

type Payment = { id: string; reference: string; businessName?: string; amount: number; status: string; type?: string; createdAt: string };

const STATUS_COLORS: Record<string, string> = {
  successful: 'bg-emerald-100 text-emerald-800',
  failed: 'bg-red-100 text-red-800',
  pending: 'bg-yellow-100 text-yellow-800',
};

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      const auth = getStoredAuth();
      const res = await apiClient<ApiResponse<Payment[]>>('/Admin/payments/ledger', { method: 'GET' }, auth?.token).catch(() => ({ data: [] as Payment[] }));
      setPayments((res as any).data || []);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = payments.filter(p => {
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesSearch = !search || p.reference?.toLowerCase().includes(search.toLowerCase()) || p.businessName?.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalRevenue = payments.filter(p => p.status === 'successful').reduce((sum, p) => sum + (p.amount || 0), 0);
  const thisMonth = payments.filter(p => p.status === 'successful' && new Date(p.createdAt).getMonth() === new Date().getMonth()).reduce((sum, p) => sum + (p.amount || 0), 0);
  const subscriptionRevenue = payments.filter(p => p.status === 'successful' && p.type === 'subscription').reduce((sum, p) => sum + (p.amount || 0), 0);
  const commissionRevenue = payments.filter(p => p.status === 'successful' && p.type === 'commission').reduce((sum, p) => sum + (p.amount || 0), 0);

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">Payment Ledger</h1>
        <p className="text-stone-500">All platform transactions, subscription payments, and commissions.</p>
      </div>

      {/* Revenue KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Revenue', value: `R${totalRevenue.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`, color: 'text-emerald-700', bg: 'from-emerald-50 to-teal-50' },
          { label: 'This Month', value: `R${thisMonth.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`, color: 'text-blue-700', bg: 'from-blue-50 to-indigo-50' },
          { label: 'Subscriptions', value: `R${subscriptionRevenue.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`, color: 'text-purple-700', bg: 'from-purple-50 to-violet-50' },
          { label: 'Commissions', value: `R${commissionRevenue.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`, color: 'text-yellow-700', bg: 'from-yellow-50 to-amber-50' },
        ].map(s => (
          <div key={s.label} className={`card bg-gradient-to-br ${s.bg} shadow-sm border border-white p-5`}>
            <p className="text-xs text-stone-500 uppercase tracking-wider mb-1">{s.label}</p>
            <p className={`text-2xl font-extrabold ${s.color}`}>{loading ? '—' : s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card bg-white shadow-sm p-4 mb-4 flex flex-col sm:flex-row gap-3">
        <input className="input flex-1" placeholder="Search by reference or business…" value={search} onChange={e => setSearch(e.target.value)} />
        <div className="flex gap-2">
          {['all', 'successful', 'pending', 'failed'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${statusFilter === s ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>
              {s}
            </button>
          ))}
        </div>
        <button className="btn bg-stone-100 text-stone-700 hover:bg-stone-200 text-sm px-4 py-2 rounded-xl font-medium">
          ⬇ Export CSV
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <div className="skeleton h-64 rounded-2xl" />
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Business</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50 transition-colors">
                  <td className="font-mono text-xs text-stone-500">{p.reference || '—'}</td>
                  <td className="font-medium text-stone-900">{p.businessName || '—'}</td>
                  <td><span className="capitalize text-sm text-stone-500">{p.type || 'subscription'}</span></td>
                  <td className="font-bold text-emerald-700">R{(p.amount || 0).toFixed(2)}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${STATUS_COLORS[p.status] || 'bg-stone-100 text-stone-600'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="text-sm text-stone-400">{new Date(p.createdAt).toLocaleDateString('en-ZA')}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-stone-400">
              <p className="text-4xl mb-3">💳</p>
              <p>No payment records found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
