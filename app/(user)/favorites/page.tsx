"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getFavorites, removeFavorite } from '@/services/favoriteService';
import type { BusinessResponseDto } from '@/services/businessService';
import { useAuth } from '@/hooks/useAuth';

export default function FavoritesPage() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<BusinessResponseDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFavorites() {
      if (!user) return;
      try {
        setLoading(true);
        const data = await getFavorites();
        setFavorites(data);
      } catch (err) {
        console.error("Failed to load favorites", err);
      } finally {
        setLoading(false);
      }
    }
    loadFavorites();
  }, [user]);

  async function handleRemove(id: string) {
    try {
      await removeFavorite(id);
      setFavorites(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      console.error("Failed to remove favorite", err);
    }
  }

  if (!user && !loading) {
    return (
      <main className="min-h-screen bg-background py-20">
        <div className="container max-w-lg text-center">
          <div className="card shadow-lg p-10">
            <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
            <p className="text-stone-600 mb-6">You need to be signed in to view your favorite businesses.</p>
            <Link href="/login" className="btn btn-primary">Sign In</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container">
        <div className="mb-8 border-b border-border pb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-stone-900 mb-2 flex items-center gap-2">
              <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              My Favorites
            </h1>
            <p className="text-stone-600">Businesses you've saved for later</p>
          </div>
          {favorites.length > 0 && (
            <span className="badge badge-gray text-sm">{favorites.length} Saved</span>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="skeleton h-[280px] rounded-2xl shadow-sm border border-border" />
            ))}
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-24 px-4 bg-white rounded-3xl border border-border shadow-sm max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 text-stone-400 rounded-full mb-4">
              <svg className="h-8 w-8 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-stone-900 mb-2">No favorites yet</h2>
            <p className="text-stone-500 mb-6">You haven't saved any businesses to your favorites list.</p>
            <Link href="/businesses" className="btn btn-primary">
              Explore Businesses
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((b: any) => (
              <div key={b.id} className="card card-hover flex flex-col h-full bg-white relative">
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-stone-900 line-clamp-1">{b.name}</h3>
                    <button 
                      onClick={() => handleRemove(b.id)}
                      className="text-stone-400 hover:text-red-500 transition-colors p-1"
                      title="Remove from favorites"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                  
                  <p className="text-stone-600 text-sm line-clamp-3 mb-4">
                    {b.description || 'A proudly South African local business enterprise.'}
                  </p>
                  
                  <div className="flex items-center gap-1.5 text-stone-500 text-sm mt-auto">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {[b.city, b.province].filter(Boolean).join(', ')}
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-stone-100">
                  <Link href={`/business/${b.id}`} className="btn w-full btn-outline justify-center">
                    View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
