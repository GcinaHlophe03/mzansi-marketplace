"use client";
import { useEffect, useState } from "react";
import { apiClient } from "@/services/apiClient";
import { getStoredAuth } from "@/services/authService";
import type { ApiResponse } from "@/types/api";

type User = { id: string; username: string; email: string; role: string; createdAt: string; isActive?: boolean };

const ROLE_TABS = ["All", "User", "BusinessOwner", "Admin"] as const;
const ROLE_COLORS: Record<string, string> = {
  Admin: "bg-yellow-100 text-yellow-800",
  BusinessOwner: "bg-emerald-100 text-emerald-800",
  User: "bg-slate-100 text-slate-700",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleTab, setRoleTab] = useState<string>("All");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    async function load() {
      const auth = getStoredAuth();
      const res = await apiClient<ApiResponse<User[]>>("/Admin/users", { method: "GET" }, auth?.token).catch(() => ({ data: [] as User[] }));
      setUsers((res as any).data || []);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.username?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleTab === "All" || u.role === roleTab;
    return matchesSearch && matchesRole;
  });

  const counts = {
    All: users.length,
    User: users.filter((u) => u.role === "User").length,
    BusinessOwner: users.filter((u) => u.role === "BusinessOwner").length,
    Admin: users.filter((u) => u.role === "Admin").length,
  };

  return (
    <div className="p-6 md:p-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-1">User Management</h1>
        <p className="text-stone-500">Manage all registered accounts on MzansiMarketplace.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Users", value: counts.All, color: "text-stone-900" },
          { label: "Consumers", value: counts.User, color: "text-emerald-700" },
          { label: "Business Owners", value: counts.BusinessOwner, color: "text-yellow-700" },
          { label: "Admins", value: counts.Admin, color: "text-red-700" },
        ].map((s) => (
          <div key={s.label} className="card bg-white shadow-sm p-5">
            <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">{s.label}</p>
            <p className={`text-3xl font-extrabold ${s.color}`}>{loading ? "—" : s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card bg-white shadow-sm p-4 mb-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <input
          className="input flex-1"
          placeholder="Search by username or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex gap-2 flex-wrap">
          {ROLE_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setRoleTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                roleTab === tab ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {tab} ({counts[tab as keyof typeof counts]})
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="skeleton h-64 rounded-2xl" />
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table w-full">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-stone-50 transition-colors">
                  <td className="font-semibold text-stone-900">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white font-bold text-sm">
                        {u.username?.charAt(0).toUpperCase()}
                      </div>
                      <span>{u.username}</span>
                    </div>
                  </td>
                  <td className="text-stone-600 text-sm">{u.email}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        ROLE_COLORS[u.role] || "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="text-stone-400 text-sm">{new Date(u.createdAt).toLocaleDateString("en-ZA")}</td>
                  <td>
                    <button
                      onClick={() => setSelectedUser(u)}
                      className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg mr-2 transition-colors"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-stone-400">
              <p className="text-4xl mb-3">👤</p>
              <p>No users found matching your search.</p>
            </div>
          )}
        </div>
      )}

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-stone-950/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-5 animate-fade-in">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-xl font-bold">
                  {selectedUser.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-stone-900">{selectedUser.username}</h2>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${ROLE_COLORS[selectedUser.role] || "bg-slate-100"}`}>
                    {selectedUser.role}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-stone-400 hover:text-stone-600 p-1 text-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b">
                <span className="text-stone-500">User ID:</span>
                <span className="font-mono text-xs text-stone-800">{selectedUser.id}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-stone-500">Email Address:</span>
                <span className="font-semibold text-stone-900">{selectedUser.email}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-stone-500">Account Type:</span>
                <span className="font-semibold text-stone-900">{selectedUser.role}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-stone-500">Member Since:</span>
                <span className="font-semibold text-stone-900">
                  {new Date(selectedUser.createdAt).toLocaleDateString("en-ZA", { dateStyle: "full" })}
                </span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={async () => {
                  const auth = getStoredAuth();
                  const suspend = !selectedUser.isActive;
                  await apiClient(`/Admin/users/${selectedUser.id}/suspend`, {
                    method: 'PUT',
                    body: JSON.stringify({ suspend, reason: suspend ? 'Admin moderation suspension' : null })
                  }, auth?.token);
                  setUsers(prev => prev.map(u => u.id === selectedUser.id ? { ...u, isActive: !suspend } : u));
                  setSelectedUser(null);
                }}
                className={`btn flex-1 justify-center text-xs font-bold ${selectedUser.isActive === false ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-red-600 hover:bg-red-700 text-white'}`}
              >
                {selectedUser.isActive === false ? 'Unsuspend Account' : 'Suspend User Account'}
              </button>
              <button
                onClick={() => setSelectedUser(null)}
                className="btn btn-outline flex-1 justify-center text-xs font-bold"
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
