"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getOrderById, updateTracking } from '@/services/orderService';

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const { user } = useAuth();
  const [order, setOrder] = useState<any>(null);
  const [status, setStatus] = useState('Pending');
  const [courier, setCourier] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const data = await getOrderById(params.id, user.token);
        setOrder(data);
        if (data) {
          setStatus(data.status || 'Pending');
          setCourier(data.courierName || '');
          setTrackingNumber(data.trackingNumber || '');
        }
      } catch (err) {
        console.error("Failed to load order", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params.id, user]);

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!user?.token) return;
    setSaving(true);
    try {
      await updateTracking(params.id, {
        trackingNumber,
        courierName: courier,
        status,
      }, user.token);
      alert('Order tracking updated successfully!');
    } catch (err) {
      console.error("Failed to update tracking", err);
      alert("Failed to update tracking.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="p-10 text-center">Loading order details...</div>;
  }

  if (!order) {
    return <div className="p-10 text-center">Order not found.</div>;
  }

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-1">Order {order.id}</h1>
          <p className="text-stone-500">Customer: {order.user?.username || 'Customer'} • Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        <span className={`badge ${status === 'Pending' ? 'badge-basic' : 'badge-gold'}`}>{status}</span>
      </div>

      <div className="card bg-white shadow-sm mb-6">
        <h2 className="text-lg font-bold text-stone-900 mb-4">Update Tracking Info</h2>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Order Status</label>
              <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="Preparing">Preparing</option>
                <option value="Shipped">Shipped / Ready for Pickup</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="label">Courier Name</label>
              <input type="text" className="input" placeholder="e.g. Courier Guy, Pudo" 
                value={courier} onChange={e => setCourier(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Tracking Number</label>
            <input type="text" className="input" placeholder="TRK-123456789" 
              value={trackingNumber} onChange={e => setTrackingNumber(e.target.value)} />
          </div>
          <button type="submit" disabled={saving} className="btn btn-primary w-full shadow-sm mt-2">
            {saving ? 'Updating...' : 'Save & Notify Customer'}
          </button>
        </form>
      </div>

      <div className="card bg-white shadow-sm">
        <h2 className="text-lg font-bold text-stone-900 mb-4">Order Items</h2>
        {order.items?.map((item: any) => (
          <div key={item.id} className="flex justify-between py-3 border-b border-stone-100">
            <span className="text-stone-700">{item.quantity}x {item.product?.name || 'Item'}</span>
            <span className="font-medium">R{item.price.toFixed(2)}</span>
          </div>
        ))}
        {(!order.items || order.items.length === 0) && (
          <div className="py-3 text-stone-500">No items found for this order.</div>
        )}
        <div className="flex justify-between py-3 mt-2 font-bold text-stone-900 text-lg">
          <span>Total</span>
          <span className="text-green-700">R{order.totalAmount?.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
