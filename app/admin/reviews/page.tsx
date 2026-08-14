"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getAdminReviews, deleteReview } from '@/services/adminService';

type Review = { id: string; userId: string; businessId: string; rating: number; comment: string; createdAt: string; flagCount?: number; businessName?: string; username?: string };

export default function AdminReviewsPage() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const data = await getAdminReviews(user.token);
        setReviews(data || []);
      } catch {
        setReviews([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function handleDelete(reviewId: string) {
    if (!user?.token) return;
    if (!confirm('Delete this review? This cannot be undone.')) return;
    setDeleting(reviewId);
    try {
      await deleteReview(reviewId, user.token);
      setReviews(prev => prev.filter(r => r.id !== reviewId));
    } catch {
      alert('Failed to delete review.');
    } finally {
      setDeleting(null);
    }
  }

  const filtered = reviews.filter(r => {
    const matchesRating = ratingFilter === 0 || r.rating === ratingFilter;
    const matchesSearch = !search || r.comment?.toLowerCase().includes(search.toLowerCase()) || r.businessName?.toLowerCase().includes(search.toLowerCase()) || r.username?.toLowerCase().includes(search.toLowerCase());
    return matchesRating && matchesSearch;
  });

  const starDisplay = (rating: number) => '★'.repeat(rating) + '☆'.repeat(5 - rating);

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">Review Moderation</h1>
        <p className="text-stone-500">Monitor and moderate all customer reviews across MzansiMarketplace.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[1,2,3,4,5].slice(0,4).map(stars => (
          <div key={stars} className="card bg-white shadow-sm p-5">
            <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">{stars}★ Reviews</p>
            <p className="text-2xl font-extrabold text-stone-900">{reviews.filter(r => r.rating === stars).length}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card bg-white shadow-sm p-4 mb-4 flex flex-col sm:flex-row gap-3">
        <input className="input flex-1" placeholder="Search review content, business, or user…" value={search} onChange={e => setSearch(e.target.value)} />
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setRatingFilter(0)} className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${ratingFilter === 0 ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>All</button>
          {[5,4,3,2,1].map(s => (
            <button key={s} onClick={() => setRatingFilter(s)} className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${ratingFilter === s ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>{s}★</button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="skeleton h-64 rounded-2xl" />
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Date</th>
                <th>User</th>
                <th>Business</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Flags</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id} className="hover:bg-stone-50 transition-colors">
                  <td className="text-sm text-stone-400 whitespace-nowrap">{new Date(r.createdAt).toLocaleDateString('en-ZA')}</td>
                  <td className="text-sm font-medium text-stone-700">{r.username || r.userId?.slice(0, 8) + '…'}</td>
                  <td className="text-sm text-stone-600">{r.businessName || r.businessId?.slice(0, 8) + '…'}</td>
                  <td>
                    <span className={`text-sm font-bold ${r.rating >= 4 ? 'text-emerald-600' : r.rating >= 3 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {starDisplay(r.rating)}
                    </span>
                  </td>
                  <td className="text-sm text-stone-600 max-w-xs">
                    <span className="line-clamp-2" title={r.comment}>{r.comment}</span>
                  </td>
                  <td>
                    {(r.flagCount || 0) > 0 ? (
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">🚩 {r.flagCount}</span>
                    ) : (
                      <span className="text-stone-300 text-sm">—</span>
                    )}
                  </td>
                  <td>
                    <button onClick={() => handleDelete(r.id)} disabled={deleting === r.id}
                      className="text-sm text-red-500 hover:text-red-700 font-medium hover:underline disabled:opacity-50">
                      {deleting === r.id ? 'Deleting…' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-stone-400">
              <p className="text-4xl mb-3">⭐</p>
              <p>No reviews found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
