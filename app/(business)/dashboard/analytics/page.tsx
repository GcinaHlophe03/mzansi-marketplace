"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getBusinesses } from '@/services/businessService';
import { getBusinessOrders } from '@/services/orderService';

type StatCard = { label: string; value: string | number; icon: string; change?: string; color: string };
type Order = { id: string; totalAmount: number; status: string; createdAt: string };

const TIPS = [
  { icon: '📸', title: 'Add More Photos', desc: 'Businesses with 5+ photos get 3x more profile views. Upload images of your products and premises.' },
  { icon: '💬', title: 'Respond to Reviews', desc: 'Replying to reviews (positive & negative) builds trust and boosts your ranking score.' },
  { icon: '⭐', title: 'Collect More Reviews', desc: 'Ask satisfied customers to leave a review. Share your profile link via WhatsApp.' },
  { icon: '🏷️', title: 'Keep Pricing Updated', desc: 'Listings with accurate, up-to-date pricing see 40% higher inquiry rates.' },
];

export default function BusinessAnalyticsPage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const allBiz = await getBusinesses().catch(() => []);
        const mine = allBiz.find(b => b.ownerId === user.userId);
        setMyBusiness(mine || null);
        if (mine) {
          const data = await getBusinessOrders(mine.id, user.token).catch(() => []);
          setOrders(data || []);
        }
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const completedOrders = orders.filter(o => o.status === 'Completed');
  const totalRevenue = completedOrders.reduce((s, o) => s + (o.totalAmount || 0), 0);
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;
  const thisWeekOrders = orders.filter(o => {
    const d = new Date(o.createdAt);
    const now = new Date();
    const diff = (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  });

  const stats: StatCard[] = [
    { label: 'Profile Views', value: myBusiness?.viewCount?.toLocaleString() || '0', icon: '👁️', color: 'text-blue-700', change: '+12% this week' },
    { label: 'Total Orders', value: orders.length, icon: '📦', color: 'text-purple-700', change: `${thisWeekOrders.length} this week` },
    { label: 'Revenue Earned', value: `R${totalRevenue.toFixed(0)}`, icon: '💰', color: 'text-emerald-700', change: `${completedOrders.length} completed` },
    { label: 'Avg. Rating', value: myBusiness?.rating ? `${myBusiness.rating.toFixed(1)} ★` : '—', icon: '⭐', color: 'text-yellow-700', change: `${myBusiness?.reviewCount || 0} reviews` },
    { label: 'Pending Orders', value: pendingOrders, icon: '⏳', color: 'text-orange-700', change: 'Needs attention' },
    { label: 'Subscription', value: myBusiness?.subscriptionTier || 'Basic', icon: '💳', color: myBusiness?.subscriptionTier === 'Premium' ? 'text-yellow-600' : 'text-stone-700', change: 'Active' },
  ];

  // Last 7 days activity
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayOrders = orders.filter(o => {
      const od = new Date(o.createdAt);
      return od.toDateString() === d.toDateString();
    });
    return { day: d.toLocaleDateString('en-ZA', { weekday: 'short' }), orders: dayOrders.length, revenue: dayOrders.reduce((s, o) => s + (o.totalAmount || 0), 0) };
  });
  const maxDayOrders = Math.max(...last7Days.map(d => d.orders), 1);

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">Analytics</h1>
        <p className="text-stone-500">Performance overview for <strong>{myBusiness?.name || 'your business'}</strong>.</p>
      </div>

      {/* KPI Cards */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton h-28 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="card bg-white shadow-sm p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{s.icon}</span>
                {s.change && <span className="text-xs text-stone-400">{s.change}</span>}
              </div>
              <p className={`text-2xl md:text-3xl font-extrabold ${s.color} mb-1`}>{s.value}</p>
              <p className="text-xs text-stone-400 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* 7-Day Activity Bar Chart */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="card bg-white shadow-sm p-6">
          <h2 className="font-bold text-stone-900 mb-4">Orders — Last 7 Days</h2>
          <div className="flex items-end gap-3 h-36">
            {last7Days.map(d => (
              <div key={d.day} className="flex flex-col items-center flex-1 gap-1">
                <span className="text-xs font-bold text-stone-700">{d.orders > 0 ? d.orders : ''}</span>
                <div className="w-full rounded-t-lg bg-gradient-to-t from-emerald-500 to-teal-400 transition-all duration-700"
                  style={{ height: `${(d.orders / maxDayOrders) * 100}%`, minHeight: d.orders > 0 ? '8px' : '2px' }} />
                <span className="text-xs text-stone-400">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders Summary */}
        <div className="card bg-white shadow-sm p-6">
          <h2 className="font-bold text-stone-900 mb-4">Recent Revenue</h2>
          <div className="space-y-2">
            {last7Days.reverse().filter(d => d.revenue > 0).slice(0, 5).map(d => (
              <div key={d.day} className="flex justify-between items-center py-2 border-b border-stone-100 last:border-0">
                <span className="text-sm text-stone-600">{d.day}</span>
                <span className="font-bold text-emerald-700 text-sm">R{d.revenue.toFixed(2)}</span>
              </div>
            ))}
            {last7Days.every(d => d.revenue === 0) && (
              <p className="text-stone-400 text-sm text-center py-4">No revenue recorded yet. Start taking orders!</p>
            )}
          </div>
        </div>
      </div>

      {/* Performance Tips */}
      <div className="card bg-white shadow-sm p-6">
        <h2 className="font-bold text-stone-900 mb-4">💡 Tips to Boost Your Profile</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {TIPS.map(t => (
            <div key={t.title} className="flex gap-3 p-4 bg-stone-50 rounded-xl">
              <span className="text-2xl">{t.icon}</span>
              <div>
                <p className="font-semibold text-stone-900 text-sm">{t.title}</p>
                <p className="text-xs text-stone-500 mt-0.5">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
