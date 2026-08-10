"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getPendingDocuments, reviewDocument } from '@/services/verificationService';

export default function AdminVerificationPage() {
  const { user } = useAuth();
  const [queue, setQueue] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const data = await getPendingDocuments(user.token);
        setQueue(data || []);
      } catch (err) {
        console.error("Failed to load queue", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function handleReview(id: string, approved: boolean) {
    if (!user?.token) return;
    
    let adminNotes = undefined;
    if (!approved) {
      const reason = prompt("Enter reason for rejection:");
      if (reason === null) return; // cancelled
      adminNotes = reason;
    }

    try {
      await reviewDocument(id, approved ? "Approved" : "Rejected", adminNotes, user.token);
      setQueue(prev => prev.filter(q => q.id !== id));
    } catch (err) {
      console.error("Failed to review document", err);
      alert("Failed to review document");
    }
  }

  if (loading) {
    return <div className="p-10 text-center">Loading pending documents...</div>;
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Verification Queue</h1>
      <p className="text-stone-500 mb-8">Review uploaded CIPC documents to verify businesses.</p>
      
      {queue.length === 0 ? (
        <div className="card bg-white shadow-sm p-12 text-center text-stone-500">
          No pending documents to review.
        </div>
      ) : (
        <div className="grid gap-4">
          {queue.map(item => (
            <div key={item.id} className="card bg-white shadow-sm flex items-center justify-between p-5">
              <div>
                <h3 className="font-bold text-stone-900 text-lg">{item.businessName || 'Business'}</h3>
                <p className="text-sm text-stone-500">Uploaded {new Date(item.uploadedAt).toLocaleDateString()}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xl">📄</span>
                  <a href={item.documentUrl} target="_blank" rel="noreferrer" className="text-green-700 font-medium hover:underline text-sm truncate max-w-xs block">
                    {item.documentUrl.split('/').pop()}
                  </a>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleReview(item.id, true)} className="btn bg-green-50 text-green-700 border border-green-200 hover:bg-green-600 hover:text-white transition-colors">
                  Approve
                </button>
                <button onClick={() => handleReview(item.id, false)} className="btn bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white transition-colors">
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
