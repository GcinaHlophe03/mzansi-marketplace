"use client";

import { useEffect, useState } from "react";
import { createBusiness, type BusinessResponseDto } from "@/services/businessService";
import { getCategories, type CategoryResponseDto } from "@/services/categoryService";

type BusinessFormProps = {
  onSuccess?: (business: BusinessResponseDto) => void;
};

const PROVINCES = [
  "Gauteng",
  "KwaZulu-Natal",
  "Western Cape",
  "Eastern Cape",
  "Free State",
  "Limpopo",
  "Mpumalanga",
  "North West",
  "Northern Cape"
];

export default function BusinessForm({ onSuccess }: BusinessFormProps) {
  const [categories, setCategories] = useState<CategoryResponseDto[]>([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    address: "",
    city: "",
    province: "Gauteng",
    phone: "",
    email: "",
    websiteUrl: "",
    instagramUrl: "",
    facebookUrl: "",
    categoryId: "",
    cipcRegistrationNumber: "",
    subscriptionTier: "Basic"
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    async function loadCategories() {
      try {
        const cats = await getCategories();
        setCategories(cats);
        if (cats.length > 0) {
          setForm((prev) => ({ ...prev, categoryId: cats[0].id }));
        }
      } catch (err) {
        console.error("Failed loading categories", err);
      }
    }
    loadCategories();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    if (!form.name || !form.address || !form.city || !form.phone || !form.email || !form.categoryId) {
      setError("Please fill in all required fields (Name, Category, Address, City, Phone, Email).");
      setLoading(false);
      return;
    }

    try {
      const result = await createBusiness(form);
      setSuccessMessage("🎉 Business registered successfully! CIPC verification initiated.");
      setForm({
        name: "",
        description: "",
        address: "",
        city: "",
        province: "Gauteng",
        phone: "",
        email: "",
        websiteUrl: "",
        instagramUrl: "",
        facebookUrl: "",
        categoryId: categories[0]?.id || "",
        cipcRegistrationNumber: "",
        subscriptionTier: "Basic"
      });

      onSuccess?.(result);
    } catch (err: any) {
      setError(err?.message || "Failed to create business. Please check details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem', maxWidth: '680px' }}>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--green-950)', marginBottom: '1.5rem' }}>
        Register Business Profile 🇿🇦
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <label className="label">Business Name *</label>
          <input
            type="text"
            className="input"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="e.g. Sipho Hardware & Electrical"
            required
          />
        </div>

        <div>
          <label className="label">Category *</label>
          <select
            className="input"
            value={form.categoryId}
            onChange={(e) => setForm((prev) => ({ ...prev, categoryId: e.target.value }))}
            required
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label className="label">Business Description</label>
        <textarea
          className="input"
          style={{ minHeight: '90px' }}
          value={form.description}
          onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
          placeholder="Describe your products, services, operating hours, and mission..."
        />
      </div>

      {/* CIPC & Subscription */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem', padding: '1rem', background: 'var(--cream-100)', borderRadius: '0.75rem' }}>
        <div>
          <label className="label">CIPC Reg No. (For Verified Badge)</label>
          <input
            type="text"
            className="input"
            value={form.cipcRegistrationNumber}
            onChange={(e) => setForm((prev) => ({ ...prev, cipcRegistrationNumber: e.target.value }))}
            placeholder="e.g. 2021/123456/07"
          />
          <span style={{ fontSize: '0.75rem', color: 'var(--stone-500)' }}>Automated CIPC validation</span>
        </div>

        <div>
          <label className="label">Subscription Tier *</label>
          <select
            className="input"
            value={form.subscriptionTier}
            onChange={(e) => setForm((prev) => ({ ...prev, subscriptionTier: e.target.value }))}
          >
            <option value="Basic">Basic (R99/mo)</option>
            <option value="Intermediate">Intermediate (R199/mo)</option>
            <option value="Premium">Premium (R299/mo)</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <label className="label">Street Address *</label>
          <input
            type="text"
            className="input"
            value={form.address}
            onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
            placeholder="123 Main Street"
            required
          />
        </div>

        <div>
          <label className="label">City / Town *</label>
          <input
            type="text"
            className="input"
            value={form.city}
            onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
            placeholder="e.g. Johannesburg, Durban"
            required
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <label className="label">Province *</label>
          <select
            className="input"
            value={form.province}
            onChange={(e) => setForm((prev) => ({ ...prev, province: e.target.value }))}
          >
            {PROVINCES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Phone Number *</label>
          <input
            type="text"
            className="input"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            placeholder="011 123 4567"
            required
          />
        </div>

        <div>
          <label className="label">Business Email *</label>
          <input
            type="email"
            className="input"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="info@business.co.za"
            required
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <label className="label">Website URL</label>
          <input
            type="text"
            className="input"
            value={form.websiteUrl}
            onChange={(e) => setForm((prev) => ({ ...prev, websiteUrl: e.target.value }))}
            placeholder="https://..."
          />
        </div>
        <div>
          <label className="label">Instagram</label>
          <input
            type="text"
            className="input"
            value={form.instagramUrl}
            onChange={(e) => setForm((prev) => ({ ...prev, instagramUrl: e.target.value }))}
            placeholder="@handle"
          />
        </div>
        <div>
          <label className="label">Facebook</label>
          <input
            type="text"
            className="input"
            value={form.facebookUrl}
            onChange={(e) => setForm((prev) => ({ ...prev, facebookUrl: e.target.value }))}
            placeholder="page name"
          />
        </div>
      </div>

      {error && <div style={{ padding: '0.75rem', background: '#fee2e2', color: '#991b1b', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}
      {successMessage && <div style={{ padding: '0.75rem', background: '#dcfce7', color: '#166534', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem' }}>{successMessage}</div>}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary"
        style={{ width: '100%', justifyContent: 'center' }}
      >
        {loading ? "Registering Business..." : "Submit Business Profile"}
      </button>
    </form>
  );
}