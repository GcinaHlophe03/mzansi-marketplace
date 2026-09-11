"use client";
import { useEffect, useState } from "react";
import { apiClient } from "@/services/apiClient";
import { getStoredAuth } from "@/services/authService";
import type { ApiResponse } from "@/types/api";

type Business = { 
  id: string; 
  name: string; 
  city: string;
  province: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isVerified: boolean;
  isSuspended?: boolean;
  subscriptionTier: string;
  createdAt: string; 
};

export default function AdminBusinessesPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);

  useEffect(() => {
    async function load() {
      const auth = getStoredAuth();
      const res = await apiClient<ApiResponse<Business[]>>("/Admin/businesses", { method: "GET" }, auth?.token).catch(() => ({ data: [] as Business[] }));
      setBusinesses((res as any).data || []);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = businesses.filter((b) => {
    return b.name?.toLowerCase().includes(search.toLowerCase()) || 
           b.city?.toLowerCase().includes(search.toLowerCase());
  });

  const counts = {
    All: businesses.length,
    Verified: businesses.filter((b) => b.isVerified).length,
    Featured: businesses.filter((b) => b.isFeatured).length,
    Suspended: businesses.filter((b) => b.isSuspended).length,
  };

  const handleSuspendToggle = async (business: Business) => {
    const auth = getStoredAuth();
    const suspend = !business.isSuspended;
    try {
      await apiClient(`/Admin/businesses/${business.id}/suspend`, {
        method: 'PUT',
        body: JSON.stringify({ suspend, reason: suspend ? 'Admin moderation suspension' : null })
      }, auth?.token);
      setBusinesses(prev => prev.map(b => b.id === business.id ? { ...b, isSuspended: suspend } : b));
      setSelectedBusiness(null);
    } catch (err) {
      console.error("Failed to toggle suspension", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this business? This action cannot be undone.")) return;
    
    const auth = getStoredAuth();
    try {
      await apiClient(`/Business/${id}`, { method: 'DELETE' }, auth?.token);
      setBusinesses(prev => prev.filter(b => b.id !== id));
      setSelectedBusiness(null);
    } catch (err) {
      console.error("Failed to delete business", err);
    }
  };

  return (
    <div className="p-6 md:p-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">Business Management</h1>
        <p className="text-stone-500">Manage all registered businesses on MzansiMarketplace.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Businesses", value: counts.All, color: "text-stone-900" },
          { label: "Verified", value: counts.Verified, color: "text-emerald-700" },
          { label: "Featured", value: counts.Featured, color: "text-amber-500" },
          { label: "Suspended", value: counts.Suspended, color: "text-red-700" },
        ].map((s) => (
          <div key={s.label} className="card bg-white shadow-sm p-5">
            <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">{s.label}</p>
            <p className={`text-3xl font-extrabold ${s.color}`}>{loading ? "—" : s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card bg-white shadow-sm p-4 mb-4">
        <input
          className="input w-full md:w-1/2"
          placeholder="Search by business name or city…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      {loading ? (
        <div className="skeleton h-64 rounded-2xl" />
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Business Name</th>
                <th>Location</th>
                <th>Status</th>
                <th>Rating</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-stone-50 transition-colors">
                  <td className="font-semibold text-stone-900">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-stone-200 flex items-center justify-center text-stone-600 font-bold text-sm overflow-hidden">
                        {b.name?.charAt(0).toUpperCase()}
                      </div>
                      <span>{b.name}</span>
                    </div>
                  </td>
                  <td className="text-stone-600 text-sm">{b.city}, {b.province}</td>
                  <td>
                    <div className="flex gap-1 flex-wrap">
                      {b.isVerified && <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">VERIFIED</span>}
                      {b.isFeatured && <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">FEATURED</span>}
                      {b.isSuspended && <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-800">SUSPENDED</span>}
                      {!b.isVerified && !b.isFeatured && !b.isSuspended && <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-stone-100 text-stone-600">STANDARD</span>}
                    </div>
                  </td>
                  <td className="text-stone-600 text-sm">
                    {b.rating > 0 ? (
                      <span className="flex items-center gap-1">
                        <span className="text-amber-500">★</span> {b.rating.toFixed(1)} ({b.reviewCount})
                      </span>
                    ) : (
                      <span className="text-stone-400">No reviews</span>
                    )}
                  </td>
                  <td className="text-stone-400 text-sm">{new Date(b.createdAt).toLocaleDateString("en-ZA")}</td>
                  <td>
                    <button
                      onClick={() => setSelectedBusiness(b)}
                      className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg transition-colors"
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-stone-400">
              <p className="text-4xl mb-3">🏢</p>
              <p>No businesses found matching your search.</p>
            </div>
          )}
        </div>
      )}

      {/* Business Details Modal */}
      {selectedBusiness && (
        <div className="fixed inset-0 bg-stone-950/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-5 animate-fade-in">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-xl font-bold">
                  {selectedBusiness.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-stone-900">{selectedBusiness.name}</h2>
                  <div className="flex gap-1 mt-1">
                    {selectedBusiness.isVerified && <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">VERIFIED</span>}
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-stone-100 text-stone-600">{selectedBusiness.subscriptionTier}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedBusiness(null)}
                className="text-stone-400 hover:text-stone-600 p-1 text-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b">
                <span className="text-stone-500">Business ID:</span>
                <span className="font-mono text-xs text-stone-800">{selectedBusiness.id}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-stone-500">Location:</span>
                <span className="font-semibold text-stone-900">{selectedBusiness.city}, {selectedBusiness.province}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-stone-500">Rating:</span>
                <span className="font-semibold text-stone-900">{selectedBusiness.rating > 0 ? `${selectedBusiness.rating.toFixed(1)} (${selectedBusiness.reviewCount} reviews)` : 'None'}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-stone-500">Status:</span>
                <span className={`font-bold ${selectedBusiness.isSuspended ? 'text-red-600' : 'text-emerald-600'}`}>
                  {selectedBusiness.isSuspended ? 'Suspended' : 'Active'}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-stone-500">Joined:</span>
                <span className="font-semibold text-stone-900">
                  {new Date(selectedBusiness.createdAt).toLocaleDateString("en-ZA", { dateStyle: "full" })}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => handleSuspendToggle(selectedBusiness)}
                className={`btn justify-center text-xs font-bold ${selectedBusiness.isSuspended ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-orange-500 hover:bg-orange-600 text-white'}`}
              >
                {selectedBusiness.isSuspended ? 'Unsuspend Business' : 'Suspend Business'}
              </button>
              <button
                onClick={() => handleDelete(selectedBusiness.id)}
                className="btn justify-center text-xs font-bold bg-red-600 hover:bg-red-700 text-white"
              >
                Delete Business Permanently
              </button>
              <button
                onClick={() => setSelectedBusiness(null)}
                className="btn btn-outline justify-center text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
