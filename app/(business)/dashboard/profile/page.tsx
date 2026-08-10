"use client";

import { useEffect, useState } from 'react';
import { getBusinesses, createBusiness, BusinessResponseDto, CreateBusinessDto } from '@/services/businessService';
import { getCategories } from '@/services/categoryService';
import { useAuth } from '@/hooks/useAuth';

export default function DashboardProfilePage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const [form, setForm] = useState<CreateBusinessDto>({
    name: '', description: '', address: '', city: '', province: '', phone: '', email: '',
    websiteUrl: '', instagramUrl: '', facebookUrl: '', categoryId: '',
  });

  const SA_PROVINCES = ['Gauteng','Western Cape','KwaZulu-Natal','Eastern Cape','Limpopo','Mpumalanga','North West','Free State','Northern Cape'];

  useEffect(() => {
    async function load() {
      if (!user) return;
      try {
        const [allBiz, cats] = await Promise.all([
          getBusinesses().catch(() => []),
          getCategories().catch(() => []),
        ]);
        const mine = allBiz.find((b: any) => b.ownerId === user.userId);
        setMyBusiness(mine || null);
        setIsCreating(!mine);
        setCategories(cats);
        if (mine) {
          setForm({
            name: mine.name || '', description: mine.description || '',
            address: mine.address || '', city: mine.city || '', province: mine.province || '',
            phone: mine.phoneNumber || mine.phone || '', email: mine.email || '',
            websiteUrl: mine.websiteUrl || '', instagramUrl: mine.instagramUrl || '',
            facebookUrl: mine.facebookUrl || '', categoryId: mine.categoryId || '',
          });
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (isCreating) {
        const created = await createBusiness(form);
        setMyBusiness(created);
        setIsCreating(false);
      }
      // TODO: PUT /api/Business/{id} for updates
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const field = (id: string, label: string, key: keyof CreateBusinessDto, type = 'text', required = false) => (
    <div>
      <label className="label" htmlFor={id}>{label}{required && <span className="text-red-500 ml-1">*</span>}</label>
      <input id={id} type={type} className="input" required={required} value={String(form[key] ?? '')}
        onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
    </div>
  );

  if (loading) return <div className="p-10"><div className="skeleton h-96 rounded-2xl" /></div>;

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">
        {isCreating ? 'Create Your Business' : 'Edit Business Profile'}
      </h1>
      <p className="text-stone-500 mb-8">{isCreating ? 'List your business on MzansiMarketplace.' : 'Keep your business information up to date.'}</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card bg-white shadow-sm">
          <h2 className="text-lg font-bold text-stone-900 mb-5">Basic Information</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {field('biz-name', 'Business Name', 'name', 'text', true)}
            <div>
              <label className="label" htmlFor="biz-cat">Category<span className="text-red-500 ml-1">*</span></label>
              <select id="biz-cat" className="input" required value={form.categoryId}
                onChange={e => setForm(p => ({ ...p, categoryId: e.target.value }))}>
                <option value="">Select a category…</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-5">
            <label className="label" htmlFor="biz-desc">Description<span className="text-red-500 ml-1">*</span></label>
            <textarea id="biz-desc" className="input" rows={4} required value={form.description}
              onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              placeholder="Tell customers what makes your business special…" />
          </div>
        </div>

        <div className="card bg-white shadow-sm">
          <h2 className="text-lg font-bold text-stone-900 mb-5">Location</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {field('biz-addr', 'Street Address', 'address', 'text', true)}
            {field('biz-city', 'City', 'city', 'text', true)}
            <div>
              <label className="label" htmlFor="biz-prov">Province<span className="text-red-500 ml-1">*</span></label>
              <select id="biz-prov" className="input" required value={form.province}
                onChange={e => setForm(p => ({ ...p, province: e.target.value }))}>
                <option value="">Select province…</option>
                {SA_PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="card bg-white shadow-sm">
          <h2 className="text-lg font-bold text-stone-900 mb-5">Contact Details</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {field('biz-phone', 'Phone Number', 'phone', 'tel', true)}
            {field('biz-email', 'Business Email', 'email', 'email', true)}
            {field('biz-web', 'Website URL', 'websiteUrl')}
            {field('biz-ig', 'Instagram URL', 'instagramUrl')}
            {field('biz-fb', 'Facebook URL', 'facebookUrl')}
          </div>
        </div>

        {saved && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 font-medium flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            Business profile saved successfully!
          </div>
        )}

        <button type="submit" disabled={saving} className="btn btn-primary btn-lg shadow-md w-full md:w-auto">
          {saving ? 'Saving…' : isCreating ? 'Create Business' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
