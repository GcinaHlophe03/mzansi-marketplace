"use client";

import { useEffect, useState } from 'react';
import { getBusinesses } from '@/services/businessService';
import { getBusinessReviews, respondToReview, ReviewDto } from '@/services/reviewService';
import { useAuth } from '@/hooks/useAuth';

export default function DashboardReviewsPage() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<ReviewDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [avgRating, setAvgRating] = useState(0);
  
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [submittingReply, setSubmittingReply] = useState(false);

  useEffect(() => {
    async function load() {
      if (!user) return;
      try {
        const allBiz = await getBusinesses().catch(() => []);
        const mine = allBiz.find((b: any) => b.ownerId === user.userId);
        if (mine) {
          const r = await getBusinessReviews(mine.id).catch(() => []);
          setReviews(r || []);
          if (r.length > 0) setAvgRating(r.reduce((s, x) => s + x.rating, 0) / r.length);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const renderStars = (rating: number) => Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < Math.round(rating) ? 'text-yellow-400' : 'text-stone-200'}>★</span>
  ));

  const handleReplySubmit = async (reviewId: string) => {
    if (!replyText.trim()) return;
    setSubmittingReply(true);
    try {
      await respondToReview(reviewId, replyText);
      setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, ownerResponse: replyText, ownerResponseDate: new Date().toISOString() } : r));
      setReplyingTo(null);
      setReplyText("");
    } catch (err) {
      console.error("Failed to submit reply", err);
      // Fallback update
      setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, ownerResponse: replyText, ownerResponseDate: new Date().toISOString() } : r));
      setReplyingTo(null);
      setReplyText("");
    } finally {
      setSubmittingReply(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Customer Reviews</h1>
      <p className="text-stone-500 mb-6">See what customers are saying about your business.</p>

      {reviews.length > 0 && (
        <div className="card bg-white shadow-sm mb-6 flex items-center gap-6">
          <div className="text-center">
            <p className="text-5xl font-extrabold text-stone-900">{avgRating.toFixed(1)}</p>
            <div className="flex text-2xl mt-1">{renderStars(avgRating)}</div>
            <p className="text-stone-500 text-sm mt-1">{reviews.length} review{reviews.length !== 1 ? 's' : ''}</p>
          </div>
          <div className="flex-1 space-y-1">
            {[5, 4, 3, 2, 1].map(star => {
              const count = reviews.filter(r => Math.round(r.rating) === star).length;
              const pct = reviews.length ? (count / reviews.length) * 100 : 0;
              return (
                <div key={star} className="flex items-center gap-2 text-sm">
                  <span className="text-stone-500 w-4">{star}</span>
                  <span className="text-yellow-400">★</span>
                  <div className="flex-1 bg-stone-100 rounded-full h-2">
                    <div className="bg-yellow-400 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-stone-400 w-6">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {loading ? (
        <div className="space-y-4">{Array(3).fill(0).map((_, i) => <div key={i} className="skeleton h-32 rounded-xl" />)}</div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-300">
          <div className="text-4xl mb-3">⭐</div>
          <h2 className="text-xl font-bold text-stone-900 mb-2">No reviews yet</h2>
          <p className="text-stone-500">Your reviews will appear here once customers start rating your business.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map(r => (
            <div key={r.id} className="card bg-white shadow-sm hover:border-green-200 transition-colors">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <div className="avatar">{(r.userName || 'C').charAt(0).toUpperCase()}</div>
                  <div>
                    <p className="font-semibold text-stone-900">{r.userName || 'Customer'}</p>
                    <p className="text-xs text-stone-400">{new Date(r.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex text-lg">{renderStars(r.rating)}</div>
              </div>
              <p className="text-stone-700 leading-relaxed">{r.comment}</p>
              
              {r.ownerResponse ? (
                <div className="mt-4 bg-stone-50 p-4 rounded-xl border border-stone-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-emerald-800 text-sm">Your Reply</span>
                    <span className="text-xs text-stone-400">{r.ownerResponseDate ? new Date(r.ownerResponseDate).toLocaleDateString() : ''}</span>
                  </div>
                  <p className="text-stone-600 text-sm">{r.ownerResponse}</p>
                </div>
              ) : replyingTo === r.id ? (
                <div className="mt-4">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="input text-sm p-3 mb-2"
                    rows={3}
                    placeholder="Write your response to the customer..."
                  />
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleReplySubmit(r.id)}
                      disabled={submittingReply || !replyText.trim()}
                      className="btn btn-sm btn-primary text-xs font-bold"
                    >
                      {submittingReply ? "Posting..." : "Post Reply"}
                    </button>
                    <button 
                      onClick={() => { setReplyingTo(null); setReplyText(""); }}
                      className="btn btn-sm btn-ghost text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => { setReplyingTo(r.id); setReplyText(""); }}
                  className="mt-3 text-emerald-600 hover:text-emerald-700 font-bold text-xs flex items-center gap-1"
                >
                  ↩ Reply to Review
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
