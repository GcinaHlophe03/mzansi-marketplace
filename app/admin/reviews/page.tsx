"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getAdminReviews, deleteReview } from '@/services/adminService';

export default function AdminReviewsPage() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const data = await getAdminReviews(user.token);
        setReviews(data || []);
      } catch (error) {
        console.error("Failed to load reviews", error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function handleDelete(reviewId: string) {
    if (!user?.token) return;
    if (!confirm("Are you sure you want to delete this review?")) return;
    try {
      await deleteReview(reviewId, user.token);
      setReviews(prev => prev.filter(r => r.id !== reviewId));
    } catch (error) {
      console.error("Failed to delete review", error);
      alert("Failed to delete review");
    }
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Review Moderation</h1>
      <p className="text-stone-500 mb-8">Monitor and moderate customer reviews across the platform.</p>
      
      <div className="card bg-white shadow-sm p-0 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-stone-500">Loading reviews...</div>
        ) : reviews.length === 0 ? (
          <div className="p-10 text-center text-stone-500">No reviews found on the platform.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>User</th>
                <th>Business</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map(review => (
                <tr key={review.id}>
                  <td className="text-sm text-stone-500">{new Date(review.createdAt).toLocaleDateString()}</td>
                  <td className="text-sm font-medium">{review.userId}</td>
                  <td className="text-sm">{review.businessId}</td>
                  <td className="text-sm">
                    <span className="text-yellow-500">★</span> {review.rating}
                  </td>
                  <td className="text-sm max-w-xs truncate" title={review.comment}>{review.comment}</td>
                  <td>
                    <button 
                      onClick={() => handleDelete(review.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
