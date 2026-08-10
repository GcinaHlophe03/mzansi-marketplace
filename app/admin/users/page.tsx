"use client";
import { useEffect, useState } from 'react';
import { apiClient } from '@/services/apiClient';
import { getStoredAuth } from '@/services/authService';
import type { ApiResponse } from '@/types/api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      const auth = getStoredAuth();
      const res = await apiClient<ApiResponse<any[]>>('/Admin/users', { method: 'GET' }, auth?.token);
      setUsers(res.data || []);
      setLoading(false);
    }
    load().catch(console.error);
  }, []);

  const filtered = users.filter(u =>
    u.username?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const roleColor: Record<string, string> = {
    Admin: 'badge-gold', BusinessOwner: 'badge-green', User: 'badge-gray',
  };

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-1">User Management</h1>
          <p className="text-stone-500">{users.length} registered accounts</p>
        </div>
      </div>

      <div className="card bg-white shadow-sm p-4 mb-4">
        <input className="input" placeholder="Search by username or email…" value={search}
          onChange={e => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div className="skeleton h-64 rounded-2xl" />
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u: any) => (
                <tr key={u.id}>
                  <td className="font-semibold text-stone-900 flex items-center gap-2">
                    <div className="avatar w-8 h-8 text-sm">{u.username?.charAt(0).toUpperCase()}</div>
                    {u.username}
                  </td>
                  <td className="text-stone-600">{u.email}</td>
                  <td><span className={`badge text-xs ${roleColor[u.role] || 'badge-basic'}`}>{u.role}</span></td>
                  <td className="text-stone-400 text-sm">{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-stone-400">No users found.</div>
          )}
        </div>
      )}
    </div>
  );
}
