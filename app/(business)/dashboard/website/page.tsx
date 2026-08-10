"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getBusinesses, updateBusiness } from '@/services/businessService';

export default function WebsitePage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  
  const [bannerUrl, setBannerUrl] = useState('');
  const [themeColor, setThemeColor] = useState('#16a34a'); // Default green-600
  const [logoUrl, setLogoUrl] = useState('');
  
  useEffect(() => {
    async function load() {
      if (!user) return;
      const allBiz = await getBusinesses().catch(() => []);
      const mine = allBiz.find((b: any) => b.ownerId === user.userId);
      if (mine) {
        setMyBusiness(mine);
        setBannerUrl(mine.bannerImageUrl || '');
        setThemeColor(mine.themeColor || '#16a34a');
        setLogoUrl(mine.logoUrl || '');
      }
    }
    load();
  }, [user]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!myBusiness) return;
    setSaving(true);
    try {
      await updateBusiness(myBusiness.id, {
        name: myBusiness.name,
        description: myBusiness.description || '',
        address: myBusiness.address || '',
        city: myBusiness.city || '',
        province: myBusiness.province || '',
        phone: myBusiness.phoneNumber || '',
        email: myBusiness.email || '',
        bannerImageUrl: bannerUrl,
        themeColor: themeColor,
        logoUrl: logoUrl
      });
      alert('Customisation saved successfully!');
    } catch (err) {
      console.error("Failed to save customisation", err);
      alert("Failed to save customisation");
    } finally {
      setSaving(false);
    }
  }

  const isEligible = myBusiness?.subscriptionTier === 'Premium' || myBusiness?.subscriptionTier === 'Intermediate';

  if (!isEligible) {
    return (
      <div className="p-6 md:p-10 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Customise Business Page</h1>
        <div className="card bg-white shadow-sm text-center py-16">
          <div className="text-5xl mb-4">🎨</div>
          <h2 className="text-xl font-bold text-stone-900 mb-2">Page Customisation</h2>
          <p className="text-stone-500 mb-6 max-w-md mx-auto">
            Custom banners and colour themes are available on the <span className="font-semibold text-green-700">Intermediate</span> and <span className="font-semibold text-amber-700">Premium</span> plans.
          </p>
          <a href="/dashboard/billing" className="btn btn-primary">Upgrade Plan</a>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Customise Business Page</h1>
      <p className="text-stone-500 mb-8">Personalise how your business appears to customers.</p>
      
      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2 space-y-6">
          <form onSubmit={handleSave} className="card bg-white shadow-sm">
            <h2 className="text-lg font-bold text-stone-900 mb-4">Appearance</h2>
            
            <div className="mb-4">
              <label className="label">Logo Image URL</label>
              <input className="input" placeholder="https://example.com/logo.jpg" 
                value={logoUrl} onChange={e => setLogoUrl(e.target.value)} />
            </div>

            <div className="mb-4">
              <label className="label">Banner Image URL</label>
              <input className="input" placeholder="https://example.com/banner.jpg" 
                value={bannerUrl} onChange={e => setBannerUrl(e.target.value)} />
              <p className="text-xs text-stone-500 mt-1">Recommended size: 1200x400px</p>
            </div>
            
            <div className="mb-6">
              <label className="label">Theme Colour</label>
              <div className="flex gap-2 items-center">
                <input type="color" className="w-10 h-10 rounded cursor-pointer border-0 p-0" 
                  value={themeColor} onChange={e => setThemeColor(e.target.value)} />
                <input type="text" className="input flex-1 font-mono uppercase" 
                  value={themeColor} onChange={e => setThemeColor(e.target.value)} />
              </div>
            </div>

            <button type="submit" disabled={saving} className="btn btn-primary w-full shadow-md" style={{ backgroundColor: themeColor, borderColor: themeColor }}>
              {saving ? 'Saving...' : 'Save Appearance'}
            </button>
          </form>
        </div>
        
        {/* Live Preview */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-3">Live Preview</h2>
          <div className="border border-stone-200 rounded-2xl overflow-hidden bg-white shadow-sm">
            <div className="h-32 bg-stone-100 flex items-center justify-center bg-cover bg-center"
                 style={{ backgroundImage: bannerUrl ? `url(${bannerUrl})` : 'none' }}>
              {!bannerUrl && <span className="text-stone-400 text-sm">No Banner Image</span>}
            </div>
            <div className="p-5 relative">
              <div className="w-16 h-16 bg-white rounded-full border-4 border-white absolute -top-8 shadow-sm flex items-center justify-center text-xl font-bold overflow-hidden"
                   style={{ color: themeColor }}>
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  myBusiness?.name?.charAt(0) || 'B'
                )}
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-stone-900">{myBusiness?.name || 'Your Business Name'}</h3>
                <p className="text-stone-500 text-sm mb-4">Cape Town, Western Cape</p>
                <button className="btn text-white w-full shadow-sm" style={{ backgroundColor: themeColor, borderColor: themeColor }}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
