"use client";

import { useEffect, useState } from 'react';
import { getBookings, updateBooking, BookingResponseDto } from '@/services/bookingService';

export default function DashboardBookingsPage() {
  const [bookings, setBookings] = useState<BookingResponseDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled'>('All');

  useEffect(() => {
    getBookings().then(setBookings).catch(console.error).finally(() => setLoading(false));
  }, []);

  async function handleStatus(id: string, status: string) {
    try {
      await updateBooking(id, { status });
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    } catch { alert('Failed to update booking status.'); }
  }

  const filtered = filter === 'All' ? bookings : bookings.filter(b => b.status === filter);
  const counts = { All: bookings.length, Pending: 0, Confirmed: 0, Completed: 0, Cancelled: 0 };
  bookings.forEach(b => { if (b.status in counts) counts[b.status as keyof typeof counts]++; });

  const statusBadge = (s: string) => {
    const cls: Record<string, string> = { Confirmed: 'badge-green', Pending: 'badge-gold', Cancelled: 'bg-red-100 text-red-700', Completed: 'badge-gray' };
    return <span className={`badge text-xs ${cls[s] || 'badge-basic'}`}>{s}</span>;
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Manage Bookings</h1>
      <p className="text-stone-500 mb-6">Review and respond to customer booking requests.</p>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {(['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'] as const).map(tab => (
          <button key={tab} onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${filter === tab ? 'bg-green-700 text-white shadow-md' : 'bg-white border border-border text-stone-600 hover:border-green-300'}`}>
            {tab} <span className="ml-1 opacity-70">({counts[tab]})</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{Array(4).fill(0).map((_, i) => <div key={i} className="skeleton h-24 rounded-xl" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-300">
          <div className="text-4xl mb-3">📅</div>
          <p className="text-stone-500">No {filter !== 'All' ? filter.toLowerCase() : ''} bookings found.</p>
        </div>
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Service</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime()).map(b => (
                <tr key={b.id}>
                  <td className="font-medium text-stone-900">{b.userName || 'Customer'}</td>
                  <td className="text-stone-600">{b.productName || 'Service'}</td>
                  <td className="text-stone-500 text-sm">{new Date(b.bookingDate).toLocaleString(undefined, { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' })}</td>
                  <td>{statusBadge(b.status)}</td>
                  <td>
                    <div className="flex gap-2">
                      {b.status === 'Pending' && (
                        <>
                          <button onClick={() => handleStatus(b.id, 'Confirmed')} className="btn btn-sm bg-green-50 text-green-700 border border-green-200 hover:bg-green-600 hover:text-white">Confirm</button>
                          <button onClick={() => handleStatus(b.id, 'Cancelled')} className="btn btn-sm bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white">Decline</button>
                        </>
                      )}
                      {b.status === 'Confirmed' && (
                        <button onClick={() => handleStatus(b.id, 'Completed')} className="btn btn-sm btn-outline">Mark Done</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
