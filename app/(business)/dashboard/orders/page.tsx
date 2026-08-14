"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { getBusinesses } from '@/services/businessService';
import { getBusinessOrders, updateOrderStatus } from '@/services/orderService';

type Order = { id: string; createdAt: string; status: string; totalAmount: number; user?: { username?: string; email?: string }; items?: { productName?: string; quantity?: number; price?: number }[] };

const STATUS_FLOW = ['Pending', 'Confirmed', 'Preparing', 'Ready', 'Completed'] as const;
type OrderStatus = typeof STATUS_FLOW[number];

const STATUS_COLORS: Record<string, string> = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Confirmed: 'bg-blue-100 text-blue-800',
  Preparing: 'bg-purple-100 text-purple-800',
  Ready: 'bg-orange-100 text-orange-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-red-100 text-red-800',
};

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  Pending: 'Confirmed',
  Confirmed: 'Preparing',
  Preparing: 'Ready',
  Ready: 'Completed',
};

export default function BusinessOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const allBiz = await getBusinesses().catch(() => []);
        const mine = allBiz.find(b => b.ownerId === user.userId);
        if (mine) {
          const data = await getBusinessOrders(mine.id, user.token);
          setOrders(data || []);
        }
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function advanceStatus(orderId: string, currentStatus: string) {
    if (!user?.token) return;
    const next = NEXT_STATUS[currentStatus as OrderStatus];
    if (!next) return;
    setUpdating(orderId);
    try {
      await updateOrderStatus(orderId, next, user.token);
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: next } : o));
    } catch {
      alert('Failed to update order status.');
    } finally {
      setUpdating(null);
    }
  }

  const filtered = orders.filter(o => statusFilter === 'All' || o.status === statusFilter);
  const counts = STATUS_FLOW.reduce((acc, s) => ({ ...acc, [s]: orders.filter(o => o.status === s).length }), {} as Record<string, number>);
  const totalRevenue = orders.filter(o => o.status === 'Completed').reduce((s, o) => s + (o.totalAmount || 0), 0);

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">Orders</h1>
        <p className="text-stone-500">Manage and fulfil customer orders. Advance them through each stage.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card bg-white shadow-sm p-5">
          <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">Total Orders</p>
          <p className="text-3xl font-extrabold text-stone-900">{orders.length}</p>
        </div>
        <div className="card bg-white shadow-sm p-5">
          <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">Pending</p>
          <p className="text-3xl font-extrabold text-yellow-700">{counts.Pending || 0}</p>
        </div>
        <div className="card bg-white shadow-sm p-5">
          <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">In Progress</p>
          <p className="text-3xl font-extrabold text-blue-700">{(counts.Confirmed || 0) + (counts.Preparing || 0)}</p>
        </div>
        <div className="card bg-white shadow-sm p-5">
          <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">Revenue Earned</p>
          <p className="text-3xl font-extrabold text-emerald-700">R{totalRevenue.toFixed(0)}</p>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {['All', ...STATUS_FLOW, 'Cancelled'].map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${statusFilter === s ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>
            {s} {s !== 'All' && <span className="ml-1 opacity-60">({orders.filter(o => o.status === s).length})</span>}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      {loading ? (
        <div className="skeleton h-64 rounded-2xl" />
      ) : filtered.length === 0 ? (
        <div className="card bg-white shadow-sm p-16 text-center">
          <p className="text-5xl mb-4">📦</p>
          <p className="text-stone-500 font-medium">No orders in this category.</p>
        </div>
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Order</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(o => {
                const nextStatus = NEXT_STATUS[o.status as OrderStatus];
                return (
                  <tr key={o.id} className="hover:bg-stone-50 transition-colors">
                    <td>
                      <div className="font-mono text-xs text-stone-400">#{o.id?.slice(0, 8)}</div>
                    </td>
                    <td className="text-sm text-stone-500 whitespace-nowrap">{new Date(o.createdAt).toLocaleDateString('en-ZA')}</td>
                    <td className="font-medium text-stone-900">{o.user?.username || 'Customer'}</td>
                    <td className="text-sm text-stone-500">{o.items?.length || '—'} item(s)</td>
                    <td className="font-bold text-emerald-700">R{(o.totalAmount || 0).toFixed(2)}</td>
                    <td>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[o.status] || 'bg-stone-100 text-stone-600'}`}>
                        {o.status}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2 items-center">
                        {nextStatus && (
                          <button
                            onClick={() => advanceStatus(o.id, o.status)}
                            disabled={updating === o.id}
                            className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 whitespace-nowrap">
                            {updating === o.id ? '…' : `→ ${nextStatus}`}
                          </button>
                        )}
                        <Link href={`/dashboard/orders/${o.id}`} className="text-xs text-stone-400 hover:text-stone-700">Details</Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
