"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getPendingDocuments, reviewDocument } from '@/services/verificationService';

type VerificationItem = { id: string; businessName?: string; cipcNumber?: string; documentUrl: string; uploadedAt: string; status?: string };

const STATUS_TABS = ['All', 'Pending', 'Approved', 'Rejected'] as const;

export default function AdminVerificationPage() {
  const { user } = useAuth();
  const [queue, setQueue] = useState<VerificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusTab, setStatusTab] = useState<string>('Pending');
  const [processing, setProcessing] = useState<string | null>(null);
  const [modal, setModal] = useState<{ item: VerificationItem; action: 'approve' | 'reject' } | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const data = await getPendingDocuments(user.token);
        setQueue(data || []);
      } catch {
        setQueue([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function handleReview(id: string, approved: boolean, reason?: string) {
    if (!user?.token) return;
    setProcessing(id);
    try {
      await reviewDocument(id, approved ? 'Approved' : 'Rejected', reason, user.token);
      setQueue(prev => prev.map(q => q.id === id ? { ...q, status: approved ? 'Approved' : 'Rejected' } : q));
    } catch {
      alert('Failed to process review.');
    } finally {
      setProcessing(null);
      setModal(null);
      setRejectReason('');
    }
  }

  const filtered = queue.filter(q => statusTab === 'All' || (q.status || 'Pending') === statusTab);
  const counts = { All: queue.length, Pending: queue.filter(q => (q.status || 'Pending') === 'Pending').length, Approved: queue.filter(q => q.status === 'Approved').length, Rejected: queue.filter(q => q.status === 'Rejected').length };

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">Verification Queue</h1>
        <p className="text-stone-500">Review uploaded CIPC documents and grant or deny verified business badges.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Submissions', value: counts.All, color: 'text-stone-900' },
          { label: 'Pending Review', value: counts.Pending, color: 'text-yellow-700' },
          { label: 'Approved', value: counts.Approved, color: 'text-emerald-700' },
          { label: 'Rejected', value: counts.Rejected, color: 'text-red-700' },
        ].map(s => (
          <div key={s.label} className="card bg-white shadow-sm p-5">
            <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">{s.label}</p>
            <p className={`text-3xl font-extrabold ${s.color}`}>{loading ? '—' : s.value}</p>
          </div>
        ))}
      </div>

      {/* Status Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {STATUS_TABS.map(tab => (
          <button key={tab} onClick={() => setStatusTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${statusTab === tab ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>
            {tab} ({counts[tab as keyof typeof counts]})
          </button>
        ))}
      </div>

      {/* Queue Cards */}
      {loading ? (
        <div className="grid gap-4">{[1,2,3].map(i => <div key={i} className="skeleton h-32 rounded-2xl" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="card bg-white shadow-sm p-16 text-center">
          <p className="text-5xl mb-4">✅</p>
          <p className="text-stone-500 font-medium">No items in this queue.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map(item => {
            const status = item.status || 'Pending';
            return (
              <div key={item.id} className="card bg-white shadow-sm p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white text-lg">🏢</div>
                      <div>
                        <h3 className="font-bold text-stone-900 text-lg">{item.businessName || 'Unnamed Business'}</h3>
                        {item.cipcNumber && <p className="text-xs text-stone-400 font-mono">CIPC: {item.cipcNumber}</p>}
                      </div>
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 pl-13">
                      <span className="text-lg">📄</span>
                      <a href={item.documentUrl} target="_blank" rel="noreferrer"
                        className="text-emerald-700 font-medium hover:underline text-sm truncate max-w-sm">
                        {item.documentUrl?.split('/').pop() || 'View Document'}
                      </a>
                    </div>
                    <p className="text-xs text-stone-400 mt-2">Submitted {new Date(item.uploadedAt).toLocaleDateString('en-ZA', { dateStyle: 'long' })}</p>
                  </div>
                  {status === 'Pending' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => setModal({ item, action: 'approve' })}
                        disabled={processing === item.id}
                        className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50">
                        ✓ Approve
                      </button>
                      <button
                        onClick={() => setModal({ item, action: 'reject' })}
                        disabled={processing === item.id}
                        className="px-5 py-2.5 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-semibold hover:bg-red-600 hover:text-white transition-colors disabled:opacity-50">
                        ✗ Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirmation Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h2 className="text-xl font-bold text-stone-900 mb-2">
              {modal.action === 'approve' ? '✅ Approve Verification' : '❌ Reject Verification'}
            </h2>
            <p className="text-stone-600 mb-4">
              {modal.action === 'approve'
                ? `Grant the verified badge to "${modal.item.businessName}"? This will display a verification checkmark on their profile.`
                : `Reject the verification request from "${modal.item.businessName}".`}
            </p>
            {modal.action === 'reject' && (
              <textarea
                className="input w-full h-24 mb-4"
                placeholder="Reason for rejection (optional)…"
                value={rejectReason}
                onChange={e => setRejectReason(e.target.value)}
              />
            )}
            <div className="flex gap-3 justify-end">
              <button onClick={() => { setModal(null); setRejectReason(''); }} className="px-5 py-2.5 bg-stone-100 text-stone-700 rounded-xl text-sm font-medium hover:bg-stone-200">
                Cancel
              </button>
              <button
                onClick={() => handleReview(modal.item.id, modal.action === 'approve', rejectReason || undefined)}
                disabled={!!processing}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-50 ${modal.action === 'approve' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'}`}>
                {processing ? 'Processing…' : modal.action === 'approve' ? 'Confirm Approval' : 'Confirm Rejection'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
