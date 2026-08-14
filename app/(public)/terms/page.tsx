import React from 'react';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background py-16">
      <div className="container max-w-4xl">
        <div className="card bg-white shadow-lg p-8 md:p-12 prose prose-stone max-w-none">
          <h1 className="text-4xl font-extrabold text-stone-900 mb-6">Terms and Conditions</h1>
          <p className="text-stone-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-6 text-stone-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">1. Introduction</h2>
              <p>Welcome to MzansiMarketplace. By accessing our platform, you agree to these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">2. User Accounts</h2>
              <p>When you create an account, you must provide accurate information. You are responsible for safeguarding your password and for all activities that occur under your account.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">3. Business Listings</h2>
              <p>Businesses must accurately describe their services and products. We reserve the right to remove any listing that violates our community guidelines or South African law.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">4. Payments and Subscriptions</h2>
              <p>All payments are processed securely via Payfast. Subscription fees are non-refundable unless required by law. Platform commission of 8% is applied on applicable transactions. You may cancel your subscription at any time.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">5. Disclaimer of Warranties</h2>
              <p>We provide the platform "as is" and make no guarantees regarding the quality, safety, or legality of services offered by businesses on MzansiMarketplace.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">6. Contact</h2>
              <p>For any legal inquiries regarding these terms, please contact legal@mzansimarketplace.co.za.</p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
