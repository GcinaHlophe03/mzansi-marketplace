"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getMyReviews, ReviewDto } from '@/services/reviewService';
import { getBusinesses, BusinessResponseDto } from '@/services/businessService';

export default function MyReviewsPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [reviews, setReviews] = useState<(ReviewDto & { business?: BusinessResponseDto })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    
    async function load() {
      try {
        const [myReviews, allBiz] = await Promise.all([
          getMyReviews().catch(() => []),
          getBusinesses().catch(() => [])
        ]);

        const enriched = myReviews.map(r => ({
          ...r,
          business: allBiz.find(b => b.id === r.businessId)
        }));
        
        setReviews(enriched);
      } catch (err) {
        console.error("Failed to load reviews", err);
      } finally {
        setLoading(false);
      }
    }
    
    load();
  }, [user, router]);

  if (loading) {
    return (
      <main className="min-h-screen bg-stone-50 py-10 px-4 md:px-10 max-w-4xl mx-auto">
        <div className="space-y-4">
          {[1, 2, 3].map(i => <div key={i} className="skeleton h-32 rounded-xl"></div>)}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-stone-50 py-10 px-4 md:px-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/overview" className="btn btn-ghost btn-sm px-2 text-stone-500 hover:text-stone-900">
            &larr; Back
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-stone-900">My Reviews</h1>
        </div>

        {reviews.length === 0 ? (
          <div className="card bg-white shadow-sm p-12 text-center border-dashed border-stone-300">
            <span className="text-5xl mb-4 block">📝</span>
            <h2 className="text-xl font-bold text-stone-900 mb-2">No reviews yet</h2>
            <p className="text-stone-500 mb-6">You haven't left any reviews for businesses on MzansiMarketplace.</p>
            <Link href="/search" className="btn btn-primary">Find Businesses to Review</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map(review => (
              <div key={review.id} className="card bg-white shadow-sm p-6 border border-stone-100">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-stone-900 text-lg">
                      {review.business?.name || 'Unknown Business'}
                    </h3>
                    <p className="text-xs text-stone-400">
                      Posted on {new Date(review.createdAt).toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <div className="flex bg-yellow-50 text-yellow-600 px-2 py-1 rounded font-bold text-sm items-center gap-1">
                    <span>★</span>
                    {review.rating}.0
                  </div>
                </div>
                
                <p className="text-stone-700 italic border-l-4 border-stone-200 pl-4 py-1 mb-4">
                  "{review.comment}"
                </p>

                {review.ownerResponse && (
                  <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 ml-4 md:ml-8 relative">
                    <div className="absolute -top-3 left-4 bg-stone-50 px-2 text-xs font-bold text-green-700">
                      Owner Response
                    </div>
                    <p className="text-sm text-stone-800">{review.ownerResponse}</p>
                    {review.ownerResponseDate && (
                      <p className="text-xs text-stone-400 mt-2">
                        {new Date(review.ownerResponseDate).toLocaleDateString('en-ZA')}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
