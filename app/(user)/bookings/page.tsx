"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBookings, BookingResponseDto, updateBooking } from '@/services/bookingService';
import { useAuth } from '@/hooks/useAuth';

export default function BookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<BookingResponseDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBookings() {
      if (!user) return;
      try {
        setLoading(true);
        const data = await getBookings();
        setBookings(data);
      } catch (err) {
        console.error("Failed to load bookings", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBookings();
  }, [user]);

  async function handleCancel(id: string) {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    try {
      await updateBooking(id, { status: "Cancelled" });
      setBookings(prev => 
        prev.map(b => b.id === id ? { ...b, status: "Cancelled" } : b)
      );
    } catch (err) {
      console.error("Failed to cancel booking", err);
      alert("Failed to cancel booking. Please try again.");
    }
  }

  if (!user && !loading) {
    return (
      <main className="min-h-screen bg-background py-20">
        <div className="container max-w-lg text-center">
          <div className="card shadow-lg p-10">
            <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
            <p className="text-stone-600 mb-6">You need to be signed in to view your bookings.</p>
            <Link href="/login" className="btn btn-primary">Sign In</Link>
          </div>
        </div>
      </main>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return <span className="badge badge-green px-3 py-1 text-xs">Confirmed</span>;
      case 'pending':
        return <span className="badge badge-gold px-3 py-1 text-xs">Pending</span>;
      case 'cancelled':
        return <span className="badge bg-red-100 text-red-800 px-3 py-1 text-xs">Cancelled</span>;
      case 'completed':
        return <span className="badge badge-gray px-3 py-1 text-xs">Completed</span>;
      default:
        return <span className="badge badge-basic px-3 py-1 text-xs">{status}</span>;
    }
  };

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container max-w-4xl">
        <div className="mb-8 border-b border-border pb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-stone-900 mb-2 flex items-center gap-2">
              <svg className="w-8 h-8 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              My Bookings
            </h1>
            <p className="text-stone-600">Manage your appointments and reservations</p>
          </div>
          {bookings.length > 0 && (
            <span className="badge badge-gray text-sm">{bookings.length} Total</span>
          )}
        </div>

        {loading ? (
          <div className="space-y-4">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="skeleton h-32 rounded-xl shadow-sm border border-border" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-24 px-4 bg-white rounded-3xl border border-border shadow-sm max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 text-green-300 rounded-full mb-4">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-stone-900 mb-2">No bookings found</h2>
            <p className="text-stone-500 mb-6">You haven't made any bookings yet.</p>
            <Link href="/businesses" className="btn btn-primary">
              Explore Services
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime()).map((booking) => (
              <div key={booking.id} className="card bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-green-300 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-stone-900">
                      {booking.productName || 'Service/Product'}
                    </h3>
                    {getStatusBadge(booking.status)}
                  </div>
                  
                  {booking.businessName && (
                    <p className="text-stone-600 mb-3 flex items-center gap-1.5 font-medium">
                      <svg className="w-4 h-4 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      {booking.businessName}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone-500">
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {new Date(booking.bookingDate).toLocaleString(undefined, {
                        weekday: 'short', month: 'short', day: 'numeric', 
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </div>
                    {booking.notes && (
                      <div className="flex items-start gap-1.5 line-clamp-2">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        {booking.notes}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-2 min-w-[140px]">
                  {booking.status !== 'Cancelled' && booking.status !== 'Completed' && (
                    <button 
                      onClick={() => handleCancel(booking.id)}
                      className="btn btn-outline text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 hover:border-red-300 w-full"
                    >
                      Cancel
                    </button>
                  )}
                  <Link href={`/messages`} className="btn btn-white border-stone-200 text-stone-700 hover:bg-stone-50 w-full">
                    Message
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
