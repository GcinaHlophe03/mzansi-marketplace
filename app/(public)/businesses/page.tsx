"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBusinesses, BusinessResponseDto } from '@/services/businessService';

export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState<BusinessResponseDto[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getBusinesses();
        setBusinesses(data);
      } catch (err) {
        console.error("Failed loading businesses", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filtered = businesses.filter(b => 
    b.name.toLowerCase().includes(search.toLowerCase()) || 
    (b.description && b.description.toLowerCase().includes(search.toLowerCase())) ||
    (b.city && b.city.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <main className="container section">
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--green-950)' }}>
          Explore South African Businesses 🇿🇦
        </h1>
        <p style={{ color: 'var(--stone-500)', marginTop: '0.5rem' }}>
          Discover trusted local service providers, stores, accountants, handymen, and artisans.
        </p>
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto 2.5rem' }}>
        <input
          type="text"
          placeholder="Search by business name, service, or city (e.g. Durban, Plumber)..."
          className="input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: '220px' }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--stone-500)' }}>
          <p style={{ fontSize: '1.2rem' }}>No businesses found matching &quot;{search}&quot;.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {filtered.map((b) => (
            <div key={b.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--stone-900)' }}>{b.name}</h3>
                  {(b as any).isVerified && <span className="badge badge-green">✓ Verified</span>}
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--stone-500)', lineHeight: '1.5', marginBottom: '1rem' }}>
                  {b.description || 'Proud South African local business enterprise.'}
                </p>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--stone-500)', marginBottom: '1rem' }}>
                  📍 {[b.city, b.province].filter(Boolean).join(', ') || 'South Africa'}
                </div>
                <Link href={`/business/${b.id}`} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                  View Full Profile & Services →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}