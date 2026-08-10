"use client";
import { useEffect, useState } from 'react';
import { apiClient } from '@/services/apiClient';
import { getStoredAuth } from '@/services/authService';
import type { ApiResponse } from '@/types/api';

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const auth = getStoredAuth();
      // Placeholder for admin payment history endpoint
      const res = await apiClient<ApiResponse<any[]>>('/Admin/payments', { method: 'GET' }, auth?.token).catch(() => ({ data: [] }));
      setPayments(res.data || []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Payment Ledger</h1>
      <p className="text-stone-500 mb-8">View all platform transactions and subscriptions.</p>
      
      {loading ? (
        <div className="skeleton h-64 rounded-2xl" />
      ) : payments.length === 0 ? (
        <div className="card bg-white shadow-sm p-12 text-center text-stone-500">
          No payment records found.
        </div>
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Business</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p, i) => (
                <tr key={i}>
                  <td className="font-mono text-sm">{p.reference}</td>
                  <td className="font-medium text-stone-900">{p.businessName}</td>
                  <td className="text-green-700 font-bold">R{p.amount.toFixed(2)}</td>
                  <td>
                    <span className={`badge text-xs ${p.status === 'successful' ? 'badge-green' : p.status === 'failed' ? 'bg-red-100 text-red-700' : 'badge-gold'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="text-sm text-stone-500">{new Date(p.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
