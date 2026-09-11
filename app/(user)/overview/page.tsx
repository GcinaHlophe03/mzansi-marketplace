"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getMyOrders } from '@/services/orderService';
import { getFavorites } from '@/services/favoriteService';
import { getMyReviews } from '@/services/reviewService';

export default function UserDashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    orders: 0,
    favorites: 0,
    reviews: 0,
  });

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    
    // Non-blocking loads for stats
    async function fetchStats() {
      if (!user) return;
      try {
        const authStore = (await import('@/services/authService')).getStoredAuth();
        const token = authStore?.token || "";
        
        const [ordersRes, favsRes, revsRes] = await Promise.allSettled([
          getMyOrders(token),
          getFavorites(),
          getMyReviews()
        ]);
        
        setStats({
          orders: ordersRes.status === 'fulfilled' ? ordersRes.value.length : 0,
          favorites: favsRes.status === 'fulfilled' ? favsRes.value.length : 0,
          reviews: revsRes.status === 'fulfilled' ? revsRes.value.length : 0,
        });
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      } finally {
        setLoading(false);
      }
    }
    
    fetchStats();
  }, [user, router]);

  if (!user || loading) {
    return (
      <div className="min-h-screen bg-stone-50 py-12 px-4 flex items-center justify-center">
        <div className="skeleton w-12 h-12 rounded-full mb-4"></div>
      </div>
    );
  }

  const quickLinks = [
    { label: 'My Orders', href: '/orders', icon: '📦', color: 'bg-blue-50 text-blue-700', stat: stats.orders },
    { label: 'Favorites', href: '/favorites', icon: '❤️', color: 'bg-red-50 text-red-600', stat: stats.favorites },
    { label: 'My Reviews', href: '/reviews', icon: '⭐', color: 'bg-yellow-50 text-yellow-700', stat: stats.reviews },
    { label: 'Messages', href: '/messages', icon: '💬', color: 'bg-green-50 text-green-700' },
    { label: 'Account Settings', href: '/account', icon: '⚙️', color: 'bg-stone-100 text-stone-700' },
  ];

  return (
    <main className="min-h-screen bg-stone-50 py-10 px-4 md:px-10">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-green-700 text-white flex items-center justify-center text-3xl font-bold shadow-md">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-stone-900">Welcome back, {user.username}!</h1>
            <p className="text-stone-500">Manage your shopping activity and account settings.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-green-200 group flex flex-col items-center text-center relative overflow-hidden">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-4 ${link.color}`}>
                {link.icon}
              </div>
              <h2 className="font-bold text-stone-900 group-hover:text-green-700 transition-colors">{link.label}</h2>
              {link.stat !== undefined && (
                 <span className="mt-2 inline-block px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-semibold">
                   {link.stat} items
                 </span>
              )}
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}
