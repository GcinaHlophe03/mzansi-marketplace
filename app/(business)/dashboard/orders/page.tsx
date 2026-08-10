"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { getBusinessOrders } from '@/services/orderService';
import { getBusinesses } from '@/services/businessService';

export default function OrdersListPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const allBiz = await getBusinesses().catch(() => []);
        const myBusiness = allBiz.find((b: any) => b.ownerId === user.userId);
        if (myBusiness) {
          const data = await getBusinessOrders(myBusiness.id, user.token);
          setOrders(data || []);
        }
      } catch (err) {
        console.error("Failed to load business orders", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  if (loading) {
    return <div className="p-10 text-center">Loading orders...</div>;
  }

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Orders</h1>
      <p className="text-stone-500 mb-8">Manage product orders and shipments.</p>
      
      <div className="card bg-white shadow-sm p-0 overflow-hidden">
        {orders.length === 0 ? (
          <div className="p-10 text-center text-stone-500">No orders received yet.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Status</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td className="font-mono text-sm">{o.id}</td>
                  <td className="text-stone-500 text-sm">{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td className="font-semibold text-stone-900">{o.user?.username || 'Customer'}</td>
                  <td>
                    <span className={`badge text-xs ${
                      o.status === 'Completed' ? 'badge-green' : 
                      o.status === 'Shipped' ? 'badge-gold' : 
                      'badge-basic'
                    }`}>{o.status}</span>
                  </td>
                  <td className="font-bold text-green-700">R{o.totalAmount.toFixed(2)}</td>
                  <td>
                    <Link href={`/dashboard/orders/${o.id}`} className="text-green-600 hover:underline font-medium text-sm">
                      Manage
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
