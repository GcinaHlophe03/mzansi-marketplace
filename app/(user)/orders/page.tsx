"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { getMyOrders } from '@/services/orderService';

export default function UserOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const data = await getMyOrders(user.token);
        setOrders(data || []);
      } catch (err) {
        console.error("Failed to load orders", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const getTimelineSteps = (status: string) => {
    const allSteps = ['Pending', 'Preparing', 'Shipped', 'Completed'];
    let currentIdx = allSteps.indexOf(status);
    if (status === 'Cancelled') currentIdx = -1;
    
    return allSteps.map((step, idx) => ({
      name: step,
      isCompleted: currentIdx >= idx,
      isCurrent: currentIdx === idx
    }));
  };

  if (loading) {
    return <div className="p-10 text-center">Loading orders...</div>;
  }

  return (
    <main className="min-h-screen bg-background py-10">
      <div className="container max-w-4xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">My Orders</h1>
        <p className="text-stone-500 mb-8">Track your purchases and view order history.</p>

        {orders.length === 0 ? (
          <div className="card bg-white shadow-sm p-12 text-center border-dashed border-stone-300">
            <div className="text-5xl mb-4">📦</div>
            <h2 className="text-xl font-bold text-stone-900 mb-2">No orders yet</h2>
            <p className="text-stone-500 mb-6">You haven't placed any orders on MzansiMarketplace.</p>
            <Link href="/search" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map(order => (
              <div key={order.id} className="card bg-white shadow-sm p-0 overflow-hidden">
                <div className="bg-stone-50 p-4 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex gap-6">
                    <div>
                      <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider mb-0.5">Order Placed</p>
                      <p className="text-sm font-medium text-stone-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider mb-0.5">Total</p>
                      <p className="text-sm font-medium text-stone-900">R{order.totalAmount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider mb-0.5">Sold By</p>
                      <Link href={`/business/${order.businessId}`} className="text-sm font-medium text-green-700 hover:underline">{order.business?.name || 'Business'}</Link>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider mb-0.5">Order ID</p>
                    <p className="text-sm font-mono font-medium text-stone-900">{order.id}</p>
                  </div>
                </div>

                <div className="p-6">
                  {/* Timeline UI */}
                  <div className="mb-8">
                    <h3 className="font-bold text-stone-900 mb-4 flex items-center justify-between">
                      <span>Order Status: <span className={
                        order.status === 'Completed' ? 'text-green-600' :
                        order.status === 'Cancelled' ? 'text-red-600' : 'text-stone-900'
                      }>{order.status}</span></span>
                      
                      {order.estimatedDeliveryDate && order.status !== 'Completed' && (
                        <span className="text-sm font-medium text-stone-500">
                          Est. Delivery: <span className="text-stone-800">{new Date(order.estimatedDeliveryDate).toLocaleDateString()}</span>
                        </span>
                      )}
                    </h3>

                    <div className="relative">
                      {/* Line */}
                      <div className="absolute top-1/2 left-0 w-full h-1 bg-stone-200 -translate-y-1/2 rounded z-0"></div>
                      
                      <div className="relative z-10 flex justify-between">
                        {getTimelineSteps(order.status).map((step) => (
                          <div key={step.name} className="flex flex-col items-center">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 mb-2 ${
                              step.isCompleted ? 'bg-green-600 border-green-600 text-white' : 
                              'bg-white border-stone-300'
                            }`}>
                              {step.isCompleted && (
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>
                            <span className={`text-xs font-semibold ${step.isCompleted ? 'text-stone-900' : 'text-stone-400'}`}>
                              {step.name}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Active line fill */}
                      <div className="absolute top-1/2 left-0 h-1 bg-green-600 -translate-y-1/2 rounded z-0 transition-all duration-500"
                           style={{ width: `${(getTimelineSteps(order.status).filter(s => s.isCompleted).length - 1) * 33.33}%` }}>
                      </div>
                    </div>
                  </div>

                  {/* Tracking Details */}
                  {order.trackingNumber && (
                    <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-lg border border-stone-200 flex items-center justify-center text-xl shadow-sm">
                          🚚
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-stone-500 uppercase">Tracking Number ({order.courierName})</p>
                          <p className="font-mono font-bold text-stone-900 tracking-wider">{order.trackingNumber}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {order.status === 'Completed' && (
                    <div className="mt-4 flex gap-3">
                      <button className="btn btn-outline btn-sm">Write Review</button>
                      <button className="btn btn-primary btn-sm">Buy Again</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
