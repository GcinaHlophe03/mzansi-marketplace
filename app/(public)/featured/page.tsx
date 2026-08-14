"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBusinesses, BusinessResponseDto } from '@/services/businessService';

export default function FeaturedPage() {
  const [businesses, setBusinesses] = useState<BusinessResponseDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBusinesses()
      .then(all => {
        // Premium-tier businesses qualify for featured placement
        const featured = all.filter(b => b.subscriptionTier === 'Premium' || b.isVerified);
        setBusinesses(featured.length > 0 ? featured : all.slice(0, 6));
      })
      .catch(() => setBusinesses([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-950 via-stone-900 to-slate-900">
      {/* Hero Banner */}
      <div className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.15)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(234,179,8,0.1)_0%,transparent_60%)]" />
        <div className="max-w-6xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-yellow-400 text-sm font-semibold mb-6">
            ⭐ FEATURED BUSINESSES
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            South Africa&apos;s<br />
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Top Verified Businesses</span>
          </h1>
          <p className="text-lg text-stone-400 max-w-2xl mx-auto mb-8">
            Hand-picked Premium and verified local businesses across every province — trusted, reviewed, and Mzansi-approved.
          </p>
          <div className="flex flex-wrap gap-3 justify-center text-sm text-stone-400">
            {['✓ CIPC Verified', '✓ Premium Listings', '✓ Trusted Reviews', '✓ Local & Legitimate'].map(t => (
              <span key={t} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="h-72 rounded-2xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : businesses.length === 0 ? (
          <div className="text-center py-24 text-stone-500">
            <p className="text-5xl mb-4">🏢</p>
            <p className="text-lg font-medium">No featured businesses yet.</p>
            <p className="text-sm mt-2">Upgrade to Premium to get featured here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businesses.map(b => (
              <Link key={b.id} href={`/business/${b.id}`}
                className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-emerald-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1 block">

                {/* Premium badge */}
                {b.subscriptionTier === 'Premium' && (
                  <div className="absolute top-4 right-4 px-2 py-1 bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs font-bold rounded-full">
                    ⭐ PREMIUM
                  </div>
                )}

                {/* Verified badge */}
                {b.isVerified && (
                  <div className="absolute top-4 left-4 px-2 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold rounded-full">
                    ✓ Verified
                  </div>
                )}

                {/* Avatar */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-2xl font-extrabold mb-4 mt-6">
                  {b.name.charAt(0)}
                </div>

                <h2 className="text-lg font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors">{b.name}</h2>
                <p className="text-stone-400 text-sm mb-3 line-clamp-2">{b.description}</p>

                <div className="flex items-center gap-4 text-xs text-stone-500">
                  {b.city && <span>📍 {b.city}</span>}
                  {b.province && <span>{b.province}</span>}
                </div>

                {b.email && (
                  <div className="mt-3 pt-3 border-t border-white/10 text-xs text-emerald-400 truncate">✉ {b.email}</div>
                )}
              </Link>
            ))}
          </div>
        )}

        {/* CTA for Business Owners */}
        <div className="mt-16 bg-gradient-to-r from-emerald-900/40 to-teal-900/40 border border-emerald-500/20 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Want to be featured here?</h2>
          <p className="text-stone-400 mb-6">Upgrade to a Premium subscription (R299/month) to get your business listed in this curated showcase and rank higher in search results.</p>
          <Link href="/dashboard/billing" className="inline-block px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg shadow-emerald-500/25">
            Upgrade to Premium →
          </Link>
        </div>
      </div>
    </div>
  );
}
