"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBusinesses, BusinessResponseDto } from '@/services/businessService';

export default function AdminDashboardPage() {
  const [businesses, setBusinesses] = useState<BusinessResponseDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await getBusinesses();
        setBusinesses(data);
      } catch (err) {
        console.error("Error loading admin stats", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const totalUsers = 128; // Simulated aggregate user metrics
  const totalBusinesses = businesses.length;
  const basicCount = businesses.filter(b => (b as any).subscriptionTier === 'Basic' || !(b as any).subscriptionTier).length;
  const interCount = businesses.filter(b => (b as any).subscriptionTier === 'Intermediate').length;
  const premCount = businesses.filter(b => (b as any).subscriptionTier === 'Premium').length;
  const verifiedCount = businesses.filter(b => (b as any).isVerified).length;
  const totalRevenue = (basicCount * 99) + (interCount * 199) + (premCount * 299);

  return (
    <main className="container section">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--green-950)' }}>
          Platform Admin Control Panel 🇿🇦
        </h1>
        <p style={{ color: 'var(--stone-500)', marginTop: '0.25rem' }}>
          Overview of registered users, businesses, CIPC verifications, and subscription metrics.
        </p>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
        <div className="stat-card">
          <div className="stat-icon">👤</div>
          <div className="stat-number">{totalUsers}</div>
          <div className="stat-label">Registered Users</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏪</div>
          <div className="stat-number">{totalBusinesses}</div>
          <div className="stat-label">Active Businesses</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✓</div>
          <div className="stat-number">{verifiedCount}</div>
          <div className="stat-label">CIPC Verified Badges</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💳</div>
          <div className="stat-number">R{totalRevenue}</div>
          <div className="stat-label">Est. Monthly Subscriptions</div>
        </div>
      </div>

      {/* Subscription Breakdown */}
      <div className="card" style={{ marginBottom: '2.5rem', padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--stone-900)' }}>
          Subscription Tier Distribution
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'var(--cream-100)', borderRadius: '0.75rem', borderLeft: '4px solid var(--stone-500)' }}>
            <span className="badge badge-basic">Basic Plan (R99/mo)</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '0.5rem' }}>{basicCount} Businesses</div>
          </div>
          <div style={{ padding: '1rem', background: 'var(--green-100)', borderRadius: '0.75rem', borderLeft: '4px solid var(--green-700)' }}>
            <span className="badge badge-intermediate">Intermediate (R199/mo)</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '0.5rem', color: 'var(--green-900)' }}>{interCount} Businesses</div>
          </div>
          <div style={{ padding: '1rem', background: '#fef3c7', borderRadius: '0.75rem', borderLeft: '4px solid #854d0e' }}>
            <span className="badge badge-premium">Premium (R299/mo)</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '0.5rem', color: '#854d0e' }}>{premCount} Businesses</div>
          </div>
        </div>
      </div>

      {/* Business Registry Table */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--stone-900)' }}>
          Registered Platform Businesses
        </h2>
        {loading ? (
          <p>Loading records...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Business Name</th>
                <th>Location</th>
                <th>CIPC Status</th>
                <th>Subscription Tier</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {businesses.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 600 }}>{b.name}</td>
                  <td>{[b.city, b.province].filter(Boolean).join(', ') || 'N/A'}</td>
                  <td>
                    {(b as any).isVerified ? (
                      <span className="badge badge-green">✓ CIPC Verified</span>
                    ) : (
                      <span className="badge badge-gray">Unverified</span>
                    )}
                  </td>
                  <td>
                    <span className={`badge badge-${((b as any).subscriptionTier || 'basic').toLowerCase()}`}>
                      {(b as any).subscriptionTier || 'Basic'}
                    </span>
                  </td>
                  <td>
                    <Link href={`/business/${b.id}`} className="btn btn-outline btn-sm">
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}
