import React from 'react';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background py-16">
      <div className="container max-w-4xl">
        <div className="card bg-white shadow-lg p-8 md:p-12 prose prose-stone max-w-none">
          <h1 className="text-4xl font-extrabold text-stone-900 mb-6">Privacy Policy</h1>
          <p className="text-stone-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-6 text-stone-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">1. Information We Collect</h2>
              <p>We collect personal information such as your name, email address, and phone number when you register an account. We also collect usage data through cookies and analytics services.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">2. How We Use Your Information</h2>
              <p>Your information is used to provide and improve our services, process transactions, communicate with you, and personalize your experience on MzansiMarketplace.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">3. Data Sharing and Security</h2>
              <p>We do not sell your personal data. We share information only with trusted third parties (like Payfast for secure payment processing) necessary to operate our platform. We use industry-standard security measures to protect your data.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">4. Your Rights (POPIA Compliance)</h2>
              <p>In accordance with the Protection of Personal Information Act (POPIA), you have the right to access, update, or request deletion of your personal data at any time.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">5. Contact Us</h2>
              <p>If you have questions about this Privacy Policy, please contact our Data Protection Officer at privacy@mzansimarketplace.co.za.</p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
