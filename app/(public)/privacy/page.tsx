"use client";

import React from "react";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background py-16 px-4">
      <div className="container max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-stone-200 shadow-sm">
        <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-4">Privacy Policy (POPIA Compliant)</h1>
        <p className="text-sm text-stone-500 mb-8">Last updated: August 2026</p>

        <div className="space-y-6 text-stone-700 leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">1. Overview</h2>
            <p>
              MzansiMarketplace is committed to protecting your personal information and complying with the Protection of Personal Information Act (POPIA) of South Africa.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">2. Information We Collect</h2>
            <p>
              We collect user-provided details including name, email address, phone number, and physical addresses (for business listings and local searches). Location data via Google Places is processed strictly to provide distance and mapping services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">3. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Facilitating bookings, orders, and inquiries with local businesses.</li>
              <li>Displaying business profiles to potential local customers.</li>
              <li>Sending important transaction updates and security notifications.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">4. Data Protection & Security</h2>
            <p>
              We use standard encryption protocols and secure server infrastructures to protect your data against unauthorized access, loss, or misuse. We never sell your personal data to third-party advertisers.
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-200 flex justify-between items-center">
          <Link href="/" className="btn btn-outline">
            ← Back to Home
          </Link>
          <Link href="/terms" className="text-green-700 font-semibold hover:underline text-sm">
            Read Terms & Conditions →
          </Link>
        </div>
      </div>
    </main>
  );
}
