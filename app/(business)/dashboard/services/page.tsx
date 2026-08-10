"use client";

import { useEffect, useState } from 'react';
import { getProducts, createProduct, ProductResponseDto, CreateProductDto } from '@/services/productservice';
import { getBusinesses } from '@/services/businessService';
import { getCategories } from '@/services/categoryService';
import { useAuth } from '@/hooks/useAuth';

export default function ServicesPage() {
  const { user } = useAuth();
  const [products, setProducts] = useState<ProductResponseDto[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<CreateProductDto>({ name: '', description: '', price: 0, businessId: '', categoryId: '' });

  useEffect(() => {
    async function load() {
      if (!user) return;
      try {
        const [allBiz, allProds, cats] = await Promise.all([
          getBusinesses().catch(() => []),
          getProducts().catch(() => []),
          getCategories().catch(() => []),
        ]);
        const mine = allBiz.find((b: any) => b.ownerId === user.userId);
        setMyBusiness(mine || null);
        setCategories(cats);
        if (mine) {
          const myProds = allProds.filter((p: any) => p.businessId === mine.id);
          setProducts(myProds);
          setForm(f => ({ ...f, businessId: mine.id }));
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const created = await createProduct(form);
      setProducts(prev => [...prev, created]);
      setShowForm(false);
      setForm(f => ({ name: '', description: '', price: 0, businessId: f.businessId, categoryId: '' }));
    } catch (err) {
      console.error("Failed to create product", err);
      alert("Failed to add service. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-1">Services & Products</h1>
          <p className="text-stone-500">Manage what you offer to customers.</p>
        </div>
        {myBusiness && (
          <button onClick={() => setShowForm(true)} className="btn btn-primary shadow-md">
            <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New
          </button>
        )}
      </div>

      {/* Add Product Form */}
      {showForm && (
        <div className="card bg-white shadow-lg mb-8 border-green-200">
          <h2 className="text-xl font-bold text-stone-900 mb-5">Add Service / Product</h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="label" htmlFor="svc-name">Name <span className="text-red-500">*</span></label>
                <input id="svc-name" className="input" required value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Hair Styling, Plumbing Repair" />
              </div>
              <div>
                <label className="label" htmlFor="svc-price">Price (ZAR) <span className="text-red-500">*</span></label>
                <input id="svc-price" className="input" type="number" min={0} step="0.01" required value={form.price}
                  onChange={e => setForm(p => ({ ...p, price: parseFloat(e.target.value) }))} placeholder="0.00" />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="svc-cat">Category <span className="text-red-500">*</span></label>
              <select id="svc-cat" className="input" required value={form.categoryId}
                onChange={e => setForm(p => ({ ...p, categoryId: e.target.value }))}>
                <option value="">Select category…</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="svc-desc">Description</label>
              <textarea id="svc-desc" className="input" rows={3} value={form.description}
                onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                placeholder="Describe this service or product…" />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn btn-primary shadow-sm">
                {saving ? 'Adding…' : 'Add Service'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn btn-ghost">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">{Array(4).fill(0).map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}</div>
      ) : !myBusiness ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-300">
          <p className="text-stone-500 mb-4">You need a business profile before adding services.</p>
          <a href="/dashboard/profile" className="btn btn-primary">Create Business First</a>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-300">
          <div className="text-4xl mb-3">📦</div>
          <h2 className="text-xl font-bold text-stone-900 mb-2">No services or products yet</h2>
          <p className="text-stone-500 mb-4">Add what you offer so customers can find and book you.</p>
          <button onClick={() => setShowForm(true)} className="btn btn-primary">Add Your First Service</button>
        </div>
      ) : (
        <div className="card bg-white shadow-sm p-0 overflow-hidden">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td className="font-semibold text-stone-900">{p.name}</td>
                  <td className="text-stone-500 max-w-xs truncate">{p.description || '—'}</td>
                  <td className="font-bold text-green-700">R{Number(p.price).toFixed(2)}</td>
                  <td>
                    <button className="text-stone-400 hover:text-red-500 transition-colors p-1" title="Delete">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
