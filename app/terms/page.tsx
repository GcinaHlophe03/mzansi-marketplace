"use client";

import React from 'react';

export default function TermsPage() {
  return (
    <main className="container section">
      <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green-950)', marginBottom: '1rem' }}>
          Terms and Conditions
        </h1>
        <p style={{ color: 'var(--stone-500)', fontSize: '0.875rem', marginBottom: '2rem' }}>
          Last Updated: August 2026 | Purely Mzansi Marketplace
        </p>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--stone-900)' }}>1. Introduction</h2>
          <p style={{ color: 'var(--stone-700)', marginTop: '0.5rem' }}>
            Welcome to MzansiMarketplace. By accessing or using our platform, you agree to comply with and be bound by these Terms and Conditions. MzansiMarketplace connects South African consumers with local businesses and freelancers.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--stone-900)' }}>2. User & Business Accounts</h2>
          <p style={{ color: 'var(--stone-700)', marginTop: '0.5rem' }}>
            - <strong>Users:</strong> Consumer accounts are free of charge. Users must create an account to book services, place orders, message businesses, or post reviews.<br/>
            - <strong>Businesses & Freelancers:</strong> Business accounts operate on a monthly subscription tier model (Basic R99/mo, Intermediate R199/mo, Premium R299/mo).
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--stone-900)' }}>3. CIPC Verification</h2>
          <p style={{ color: 'var(--stone-700)', marginTop: '0.5rem' }}>
            Businesses providing a valid CIPC registration number will be automatically verified via our CIPC API integration to earn a <strong>Verified Badge</strong>. Providing fraudulent information will result in immediate termination.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--stone-900)' }}>4. Payments & Platform Commission</h2>
          <p style={{ color: 'var(--stone-700)', marginTop: '0.5rem' }}>
            Payments are securely processed via <strong>PayFast</strong>. We do not store sensitive credit/debit card information. A standard <strong>8% platform commission</strong> applies to product and service orders processed through MzansiMarketplace.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--stone-900)' }}>5. Governing Law</h2>
          <p style={{ color: 'var(--stone-700)', marginTop: '0.5rem' }}>
            These terms are governed by the laws of the Republic of South Africa.
          </p>
        </section>
      </div>
    </main>
  );
}
