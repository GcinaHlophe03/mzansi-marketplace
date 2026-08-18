"use client";

import React from "react";
import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background py-16 px-4">
      <div className="container max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-stone-200 shadow-sm">
        <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-4">Terms & Conditions</h1>
        <p className="text-sm text-stone-500 mb-8">Last updated: August 2026</p>

        <div className="space-y-6 text-stone-700 leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">1. Introduction</h2>
            <p>
              Welcome to MzansiMarketplace ("we", "our", "us"). By accessing or using our website and services, you agree to comply with and be bound by these Terms and Conditions. Please read them carefully before using our platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">2. Business Listings & Registration</h2>
            <p>
              Business owners registering on MzansiMarketplace warrant that all information provided—including business details, contact information, pricing, images, and operating addresses—is accurate, legal, and truthful in accordance with South African laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">3. User Conduct</h2>
            <p>
              Users agree not to misuse the platform, submit fake reviews, engage in fraudulent transactions, or attempt unauthorized access to platform assets.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">4. Payments & Subscriptions</h2>
            <p>
              Subscription tier fees for businesses (Basic, Intermediate, Premium) are billed monthly in South African Rand (ZAR). Cancellations can be made at any time prior to the next billing cycle via the vendor dashboard.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">5. Limitation of Liability</h2>
            <p>
              MzansiMarketplace serves as a directory and marketplace platform connecting buyers with verified local vendors. We are not liable for dispute agreements or service fulfillment directly between buyers and independent vendors.
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-200 flex justify-between items-center">
          <Link href="/" className="btn btn-outline">
            ← Back to Home
          </Link>
          <Link href="/privacy" className="text-green-700 font-semibold hover:underline text-sm">
            Read Privacy Policy →
          </Link>
        </div>
      </div>
    </main>
  );
}
