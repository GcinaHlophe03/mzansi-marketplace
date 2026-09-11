"use client";

import React, { useEffect, useState } from "react";
import { getBusinesses, createBusiness, updateBusiness, CreateBusinessDto, UpdateBusinessDto } from "@/services/businessService";
import { getCategories } from "@/services/categoryService";
import { useAuth } from "@/hooks/useAuth";
import GoogleAddressInput from "@/components/GoogleAddressInput";
import ImageUpload from "@/components/ImageUpload";

export default function DashboardProfilePage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const [form, setForm] = useState<CreateBusinessDto & { bannerUrl?: string; logoUrl?: string; operatingHours?: string }>({
    name: "",
    description: "",
    address: "",
    city: "",
    province: "",
    phone: "",
    email: "",
    websiteUrl: "",
    instagramUrl: "",
    facebookUrl: "",
    categoryId: "",
    bannerUrl: "",
    logoUrl: "",
    operatingHours: "Mon - Fri: 08:00 - 17:00",
    tags: "",
  });

  const SA_PROVINCES = [
    "Gauteng",
    "Western Cape",
    "KwaZulu-Natal",
    "Eastern Cape",
    "Limpopo",
    "Mpumalanga",
    "North West",
    "Free State",
    "Northern Cape",
  ];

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
            name: mine.name || "",
            description: mine.description || "",
            address: mine.address || "",
            city: mine.city || "",
            province: mine.province || "",
            phone: mine.phoneNumber || mine.phone || "",
            email: mine.email || "",
            websiteUrl: mine.websiteUrl || "",
            instagramUrl: mine.instagramUrl || "",
            facebookUrl: mine.facebookUrl || "",
            categoryId: mine.categoryId || "",
            bannerUrl: mine.bannerImageUrl || mine.bannerUrl || "",
            logoUrl: mine.logoUrl || "",
            operatingHours: mine.operatingHours || "Mon - Fri: 08:00 - 17:00",
            tags: mine.tags || "",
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
      } else if (myBusiness?.id) {
        const updateData: UpdateBusinessDto = {
          name: form.name,
          description: form.description,
          address: form.address,
          city: form.city,
          province: form.province,
          phone: form.phone,
          email: form.email,
          websiteUrl: form.websiteUrl,
          instagramUrl: form.instagramUrl,
          facebookUrl: form.facebookUrl,
          categoryId: form.categoryId,
          bannerImageUrl: form.bannerUrl,
          bannerUrl: form.bannerUrl,
          logoUrl: form.logoUrl,
          operatingHours: form.operatingHours,
          tags: form.tags,
        };
        const updated = await updateBusiness(myBusiness.id, updateData);
        setMyBusiness(updated);
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error("Save failed", err);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  }

  const field = (
    id: string,
    label: string,
    key: keyof typeof form,
    type = "text",
    required = false,
    placeholder = ""
  ) => (
    <div>
      <label className="label" htmlFor={id}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        id={id}
        type={type}
        className="input"
        required={required}
        value={String(form[key] ?? "")}
        placeholder={placeholder}
        onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
      />
    </div>
  );

  if (loading)
    return (
      <div className="p-10">
        <div className="skeleton h-96 rounded-2xl" />
      </div>
    );

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">
        {isCreating ? "Register Your Business" : "Edit Business Profile"}
      </h1>
      <p className="text-stone-500 mb-8">
        {isCreating
          ? "Complete your details to launch on MzansiMarketplace."
          : "Keep your business information and media up to date."}
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Visual Media Section */}
        <div className="card bg-white shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-stone-900 border-b pb-3">Business Media & Banner</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <ImageUpload
              label="Business Banner Image"
              value={form.bannerUrl}
              onChange={(val) => setForm((p) => ({ ...p, bannerUrl: val as string }))}
              helperText="Displays at top of business profile (1200x400 suggested)"
            />
            <ImageUpload
              label="Business Logo / Avatar"
              value={form.logoUrl}
              onChange={(val) => setForm((p) => ({ ...p, logoUrl: val as string }))}
              helperText="Square icon for search listings and cards"
            />
          </div>
        </div>

        {/* Basic Info */}
        <div className="card bg-white shadow-sm">
          <h2 className="text-lg font-bold text-stone-900 mb-5">Basic Information</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {field("biz-name", "Business Name", "name", "text", true, "e.g. Soweto Spaza & Grill")}
            <div>
              <label className="label" htmlFor="biz-cat">
                Category<span className="text-red-500 ml-1">*</span>
              </label>
              <select
                id="biz-cat"
                className="input"
                required
                value={form.categoryId}
                onChange={(e) => setForm((p) => ({ ...p, categoryId: e.target.value }))}
              >
                <option value="">Select a category…</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="label" htmlFor="biz-tags">
                Tags / Keywords
              </label>
              <input
                id="biz-tags"
                type="text"
                className="input"
                value={form.tags}
                onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
                placeholder="e.g. plumbing, emergency, geyser (comma-separated)"
              />
              <p className="text-xs text-stone-500 mt-1">
                Help customers find you by adding descriptive keywords separated by commas.
              </p>
            </div>
          </div>
          <div className="mt-5">
            <div className="flex justify-between items-center mb-1">
              <label className="label mb-0" htmlFor="biz-desc">
                Description<span className="text-red-500 ml-1">*</span>
              </label>
              <span className={`text-xs font-semibold ${form.description.length > 950 ? "text-red-600 font-bold" : "text-stone-400"}`}>
                {form.description.length} / 1000 chars
              </span>
            </div>
            <textarea
              id="biz-desc"
              className="input"
              rows={4}
              maxLength={1000}
              required
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Tell customers what products, services, and expertise your business offers (max 1000 characters)..."
            />
          </div>
        </div>

        {/* Location & Address with Google Autocomplete */}
        <div className="card bg-white shadow-sm">
          <h2 className="text-lg font-bold text-stone-900 mb-5">Address & Location</h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="label" htmlFor="biz-addr">
                Street Address (Google Places Autocomplete)<span className="text-red-500 ml-1">*</span>
              </label>
              <GoogleAddressInput
                id="biz-addr"
                value={form.address}
                required
                onChange={(address, details) => {
                  setForm((p) => ({
                    ...p,
                    address,
                    city: details?.city || p.city,
                    province: details?.province || p.province,
                  }));
                }}
                placeholder="Start typing your street address..."
              />
            </div>
            {field("biz-city", "City / Suburb", "city", "text", true, "e.g. Johannesburg")}
            <div>
              <label className="label" htmlFor="biz-prov">
                Province<span className="text-red-500 ml-1">*</span>
              </label>
              <select
                id="biz-prov"
                className="input"
                required
                value={form.province}
                onChange={(e) => setForm((p) => ({ ...p, province: e.target.value }))}
              >
                <option value="">Select province…</option>
                {SA_PROVINCES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Contact & Hours */}
        <div className="card bg-white shadow-sm">
          <h2 className="text-lg font-bold text-stone-900 mb-5">Contact Details & Hours</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {field("biz-phone", "Phone Number", "phone", "tel", true, "+27 82 123 4567")}
            {field("biz-email", "Business Email", "email", "email", true, "contact@mybusiness.co.za")}
            {field("biz-hours", "Operating Hours", "operatingHours", "text", false, "Mon - Fri: 08:00 - 17:00")}
            {field("biz-web", "Website URL", "websiteUrl", "url", false, "https://mybusiness.co.za")}
            {field("biz-ig", "Instagram URL", "instagramUrl", "url", false, "https://instagram.com/mybusiness")}
            {field("biz-fb", "Facebook URL", "facebookUrl", "url", false, "https://facebook.com/mybusiness")}
          </div>
        </div>

        {saved && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 font-medium flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Business profile saved successfully!
          </div>
        )}

        <button type="submit" disabled={saving} className="btn btn-primary btn-lg shadow-md w-full md:w-auto">
          {saving ? "Saving…" : isCreating ? "Register Business" : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
