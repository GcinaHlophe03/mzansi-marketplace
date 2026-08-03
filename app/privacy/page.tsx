"use client";

import React from 'react';

export default function PrivacyPage() {
  return (
    <main className="container section">
      <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green-950)', marginBottom: '1rem' }}>
          Privacy Policy (POPIA Compliant)
        </h1>
        <p style={{ color: 'var(--stone-500)', fontSize: '0.875rem', marginBottom: '2rem' }}>
          Last Updated: August 2026 | Protection of Personal Information Act (POPIA)
        </p>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--stone-900)' }}>1. Data Collection</h2>
          <p style={{ color: 'var(--stone-700)', marginTop: '0.5rem' }}>
            We collect personal information necessary to deliver our services, including name, email address, contact numbers, business registration details, and communication records between users and businesses.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--stone-900)' }}>2. How We Use Your Data</h2>
          <p style={{ color: 'var(--stone-700)', marginTop: '0.5rem' }}>
            Your data is used strictly for account management, processing bookings and orders, enabling business-customer communications, and performing automated CIPC business verification.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--stone-900)' }}>3. Payment Security & Third Parties</h2>
          <p style={{ color: 'var(--stone-700)', marginTop: '0.5rem' }}>
            We do <strong>NOT</strong> store or hold user payment card details on our servers. All financial transactions are redirected and handled securely by <strong>PayFast</strong>, an encrypted PCI-DSS compliant South African payment gateway.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--stone-900)' }}>4. Your POPIA Rights</h2>
          <p style={{ color: 'var(--stone-700)', marginTop: '0.5rem' }}>
            Under POPIA, South African citizens have the right to access, update, or request the deletion of their personal data stored with MzansiMarketplace at any time.
          </p>
        </section>
      </div>
    </main>
  );
}
