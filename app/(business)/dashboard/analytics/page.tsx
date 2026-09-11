"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getBusinesses } from "@/services/businessService";
import { getBusinessOrders } from "@/services/orderService";
import { getProducts } from "@/services/productservice";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer
} from 'recharts';

type StatCard = { label: string; value: string | number; icon: string; change?: string; color: string };
type Order = { id: string; totalAmount: number; status: string; createdAt: string };

const TIPS = [
  { icon: "📸", title: "Add More Photos", desc: "Businesses with 5+ photos get 3x more profile views. Upload images of your products and premises." },
  { icon: "💬", title: "Respond to Reviews", desc: "Replying to reviews (positive & negative) builds trust and boosts your ranking score." },
  { icon: "⭐", title: "Collect More Reviews", desc: "Ask satisfied customers to leave a review. Share your profile link via WhatsApp." },
  { icon: "🏷️", title: "Keep Pricing Updated", desc: "Listings with accurate, up-to-date pricing see 40% higher inquiry rates." },
];

export default function BusinessAnalyticsPage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const allBiz = await getBusinesses().catch(() => []);
        const mine = Array.isArray(allBiz) ? allBiz.find((b) => b.ownerId === user.userId) : null;
        setMyBusiness(mine || null);

        if (mine) {
          const [orderData, prodData] = await Promise.all([
            getBusinessOrders(mine.id, user.token).catch(() => []),
            getProducts().catch(() => []),
          ]);

          const safeOrders = Array.isArray(orderData) ? orderData : (orderData as any)?.data || [];
          const safeProds = Array.isArray(prodData) ? prodData : (prodData as any)?.data || [];
          
          setOrders(safeOrders);
          setProducts(safeProds.filter((p: any) => p.businessId === mine.id));
        }
      } catch (err) {
        console.error("Failed loading analytics", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const safeOrdersList = Array.isArray(orders) ? orders : [];
  const completedOrders = safeOrdersList.filter((o) => o && o.status === "Completed");
  const totalRevenue = completedOrders.reduce((s, o) => s + (o.totalAmount || 0), 0);
  const pendingOrders = safeOrdersList.filter((o) => o && o.status === "Pending").length;
  
  const thisWeekOrders = safeOrdersList.filter((o) => {
    if (!o || !o.createdAt) return false;
    const d = new Date(o.createdAt);
    const now = new Date();
    const diff = (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  });

  const stats: StatCard[] = [
    { label: "Profile Views", value: myBusiness?.viewCount?.toLocaleString() || "0", icon: "👁️", color: "text-blue-700", change: "+12% this week" },
    { label: "Total Products", value: products.length, icon: "🛍️", color: "text-emerald-700", change: "Listed online" },
    { label: "Total Orders", value: safeOrdersList.length, icon: "📦", color: "text-purple-700", change: `${thisWeekOrders.length} this week` },
    { label: "Revenue Earned", value: `R${totalRevenue.toFixed(0)}`, icon: "💰", color: "text-emerald-700", change: `${completedOrders.length} completed` },
    { label: "Avg. Rating", value: myBusiness?.rating ? `${myBusiness.rating.toFixed(1)} ★` : "—", icon: "⭐", color: "text-yellow-700", change: `${myBusiness?.reviewCount || 0} reviews` },
    { label: "Pending Orders", value: pendingOrders, icon: "⏳", color: "text-orange-700", change: "Needs attention" },
  ];

  // Last 7 days activity
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayOrders = safeOrdersList.filter((o) => {
      if (!o || !o.createdAt) return false;
      const od = new Date(o.createdAt);
      return od.toDateString() === d.toDateString();
    });
    return {
      day: d.toLocaleDateString("en-ZA", { weekday: "short" }),
      orders: dayOrders.length,
      revenue: dayOrders.reduce((s, o) => s + (o.totalAmount || 0), 0),
    };
  });
  const maxDayOrders = Math.max(...last7Days.map((d) => d.orders), 1);

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">Analytics & Performance</h1>
        <p className="text-stone-500">
          Performance overview for <strong>{myBusiness?.name || "your business"}</strong>.
        </p>
      </div>

      {!loading && (!myBusiness?.subscriptionTier || myBusiness.subscriptionTier === 'Basic') && (
        <div className="card bg-stone-900 text-white shadow-xl p-8 md:p-12 text-center mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>
          <div className="relative z-10 max-w-lg mx-auto">
            <span className="text-6xl mb-4 block">🔒</span>
            <h2 className="text-2xl font-bold mb-3">Unlock Advanced Analytics</h2>
            <p className="text-stone-300 mb-6 text-sm">
              You are currently on the <strong>Basic Tier</strong>. Upgrade to Intermediate or Premium to view profile views, revenue trends, and detailed order analytics.
            </p>
            <button className="btn bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 shadow-lg">
              Upgrade Subscription
            </button>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="skeleton h-28 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {stats.map((s) => (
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

      {(!myBusiness || myBusiness.subscriptionTier !== 'Basic') && (
        <>
          {/* 7-Day Activity Bar Chart */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="card bg-white shadow-sm p-6">
              <h2 className="font-bold text-stone-900 mb-4">Orders — Last 7 Days</h2>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={last7Days.slice().reverse()} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} allowDecimals={false} />
                    <RechartsTooltip cursor={{ fill: '#f5f5f4' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="orders" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Revenue Summary */}
            <div className="card bg-white shadow-sm p-6">
              <h2 className="font-bold text-stone-900 mb-4">Revenue — Last 7 Days</h2>
              {last7Days.every((d) => d.revenue === 0) ? (
                <div className="h-48 flex items-center justify-center">
                  <p className="text-stone-400 text-sm text-center">No revenue recorded yet. Start taking orders!</p>
                </div>
              ) : (
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={last7Days.slice().reverse()} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} tickFormatter={(val) => `R${val}`} />
                      <RechartsTooltip formatter={(value: number) => [`R${value.toFixed(2)}`, 'Revenue']} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Line type="monotone" dataKey="revenue" stroke="#047857" strokeWidth={3} dot={{ r: 4, fill: '#047857', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Performance Tips */}
      <div className="card bg-white shadow-sm p-6">
        <h2 className="font-bold text-stone-900 mb-4">💡 Tips to Boost Your Profile</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {TIPS.map((t) => (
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
