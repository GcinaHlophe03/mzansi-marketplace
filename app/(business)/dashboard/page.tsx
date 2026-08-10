"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getBusinesses } from '@/services/businessService';
import { getBookings } from '@/services/bookingService';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user) return;
      try {
        const [allBiz, allBookings] = await Promise.all([
          getBusinesses().catch(() => []),
          getBookings().catch(() => []),
        ]);
        const mine = allBiz.find((b: any) => b.ownerId === user.userId);
        setMyBusiness(mine || null);
        setBookings(allBookings);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const pendingBookings = bookings.filter(b => b.status === 'Pending').length;
  const confirmedBookings = bookings.filter(b => b.status === 'Confirmed').length;

  const stats = [
    { label: 'Total Bookings', value: bookings.length, icon: '📅', color: 'bg-blue-50 text-blue-700' },
    { label: 'Pending', value: pendingBookings, icon: '⏳', color: 'bg-amber-50 text-amber-700' },
    { label: 'Confirmed', value: confirmedBookings, icon: '✅', color: 'bg-green-50 text-green-700' },
    { label: 'Rating', value: myBusiness?.rating ? myBusiness.rating.toFixed(1) : '—', icon: '⭐', color: 'bg-yellow-50 text-yellow-700' },
  ];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900">
          Welcome back, {user?.username} 👋
        </h1>
        <p className="text-stone-500 mt-1">Here's what's happening with your business today.</p>
      </div>

      {/* Subscription Banner */}
      {myBusiness && (
        <div className={`mb-8 p-5 rounded-2xl flex items-center justify-between gap-4 ${
          myBusiness.subscriptionTier === 'Premium' ? 'bg-amber-50 border border-amber-200' :
          myBusiness.subscriptionTier === 'Intermediate' ? 'bg-green-50 border border-green-200' :
          'bg-stone-50 border border-stone-200'
        }`}>
          <div>
            <p className="font-bold text-stone-900 text-lg">{myBusiness.name}</p>
            <p className="text-stone-500 text-sm mt-0.5">
              Current plan: <span className="font-semibold">{myBusiness.subscriptionTier || 'Basic'}</span>
              {myBusiness.isVerified && <span className="ml-2 badge badge-green text-xs">✓ Verified</span>}
            </p>
          </div>
          <Link href="/dashboard/billing" className="btn btn-outline btn-sm whitespace-nowrap">
            Manage Plan
          </Link>
        </div>
      )}

      {/* No business yet */}
      {!loading && !myBusiness && (
        <div className="mb-8 p-6 bg-white border-2 border-dashed border-green-300 rounded-2xl text-center">
          <div className="text-4xl mb-3">🏪</div>
          <h2 className="text-xl font-bold text-stone-900 mb-2">You haven't created a business yet</h2>
          <p className="text-stone-500 mb-4">List your business on MzansiMarketplace to start reaching customers.</p>
          <Link href="/dashboard/profile" className="btn btn-primary">Create My Business</Link>
        </div>
      )}

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {Array(4).fill(0).map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="card bg-white shadow-sm">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${s.color}`}>
                {s.icon}
              </div>
              <p className="stat-number">{s.value}</p>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <h2 className="text-lg font-bold text-stone-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Edit Business Profile', href: '/dashboard/profile', desc: 'Update name, address, contact', icon: '📝' },
          { label: 'Add Service / Product', href: '/dashboard/services', desc: 'Expand your offerings', icon: '➕' },
          { label: 'View Bookings', href: '/dashboard/bookings', desc: `${pendingBookings} pending requests`, icon: '📅' },
          { label: 'Read Messages', href: '/dashboard/messages', desc: 'Customer inquiries', icon: '💬' },
          { label: 'View Analytics', href: '/dashboard/analytics', desc: 'Page views & conversions', icon: '📊' },
          { label: 'Manage Billing', href: '/dashboard/billing', desc: 'Upgrade your subscription', icon: '💳' },
        ].map(action => (
          <Link key={action.href} href={action.href} className="card bg-white hover:bg-green-50 hover:border-green-200 transition-all cursor-pointer p-5">
            <div className="text-2xl mb-2">{action.icon}</div>
            <p className="font-semibold text-stone-900 text-sm mb-1">{action.label}</p>
            <p className="text-xs text-stone-500">{action.desc}</p>
          </Link>
        ))}
      </div>

      {/* Recent Bookings */}
      {bookings.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-stone-900">Recent Bookings</h2>
            <Link href="/dashboard/bookings" className="text-green-700 text-sm font-semibold hover:underline">View all →</Link>
          </div>
          <div className="card bg-white p-0 overflow-hidden shadow-sm">
            <table className="table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 5).map(b => (
                  <tr key={b.id}>
                    <td className="font-medium">{b.productName || 'Service'}</td>
                    <td>{new Date(b.bookingDate).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge text-xs ${
                        b.status === 'Confirmed' ? 'badge-green' :
                        b.status === 'Pending' ? 'badge-gold' :
                        b.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                        'badge-gray'
                      }`}>{b.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}