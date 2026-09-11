"use client";

import { useState, useEffect } from 'react';
import { getSubscriptionTiers, checkoutSubscription, getBusinessSubscription, SubscriptionTier } from '@/services/paymentService';
import { getBusinesses } from '@/services/businessService';
import { useAuth } from '@/hooks/useAuth';

export default function BillingPage() {
  const { user } = useAuth();
  const [tiers, setTiers] = useState<SubscriptionTier[]>([]);
  const [currentSub, setCurrentSub] = useState<any>(null);
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      if (!user) return;
      try {
        const [tierData, allBiz] = await Promise.all([
          getSubscriptionTiers().catch(() => []),
          getBusinesses().catch(() => []),
        ]);
        setTiers(tierData);
        const mine = allBiz.find((b: any) => b.ownerId === user.userId);
        setMyBusiness(mine || null);
        if (mine) {
          const sub = await getBusinessSubscription(mine.id).catch(() => null);
          setCurrentSub(sub);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function handleUpgrade(tier: string) {
    if (!myBusiness) return;
    setUpgrading(tier);
    try {
      const result = await checkoutSubscription(myBusiness.id, tier);
      if (result?.checkoutUrl) {
        window.location.href = result.checkoutUrl;
      }
    } catch (err) {
      console.error("Checkout failed", err);
      alert("Payment checkout failed. Please try again.");
    } finally {
      setUpgrading(null);
    }
  }

  const tierColors: Record<string, string> = {
    Basic: 'bg-stone-50 border-stone-200',
    Intermediate: 'bg-green-50 border-green-300',
    Premium: 'bg-amber-50 border-amber-300',
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Subscription & Billing</h1>
      <p className="text-stone-500 mb-8">Choose the plan that fits your business needs.</p>

      {/* Current Plan */}
      {currentSub && (
        <div className="mb-8 p-5 bg-green-50 border border-green-200 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-sm text-green-700 font-semibold mb-1">Current Plan</p>
            <p className="text-2xl font-bold text-stone-900">{currentSub.tier}</p>
            <p className="text-sm text-stone-500 mt-1">
              Renews: {new Date(currentSub.endDate).toLocaleDateString()}
            </p>
          </div>
          <span className="badge badge-green text-sm px-4 py-1.5">Active</span>
        </div>
      )}

      {loading ? (
        <div className="grid md:grid-cols-3 gap-6">
          {Array(3).fill(0).map((_, i) => <div key={i} className="skeleton h-96 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => {
            const isCurrent = currentSub?.tier === tier.name || myBusiness?.subscriptionTier === tier.name;
            const isPopular = tier.name === 'Intermediate';
            return (
              <div key={tier.name} className={`plan-card ${isPopular ? 'popular' : ''} ${tierColors[tier.name]}`}>
                {isPopular && (
                  <div className="absolute top-0 left-0 right-0 bg-green-600 text-white text-center text-xs font-bold py-1.5 rounded-t-[1.25rem]">
                    MOST POPULAR
                  </div>
                )}
                <div className={isPopular ? 'mt-6' : ''}>
                  <h3 className="text-xl font-bold text-stone-900 mb-1">{tier.name}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="plan-currency">R</span>
                    <span className="plan-price">{tier.priceZAR}</span>
                    <span className="text-stone-500 text-sm">/mo</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {tier.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-stone-700">
                        <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  {isCurrent ? (
                    <div className="btn w-full bg-stone-100 text-stone-600 border border-stone-200 cursor-default justify-center">
                      Current Plan
                    </div>
                  ) : (
                    <button
                      onClick={() => handleUpgrade(tier.name)}
                      disabled={upgrading === tier.name}
                      className={`btn w-full justify-center shadow-sm ${isPopular ? 'btn-primary' : 'btn-outline'}`}
                    >
                      {upgrading === tier.name ? 'Redirecting...' : `Upgrade to ${tier.name}`}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8 p-5 bg-stone-50 rounded-2xl border border-stone-200 text-sm text-stone-600">
        <p className="font-semibold text-stone-900 mb-1">💳 Monthly Payfast Invoice Payment Request Model</p>
        <p>No card details stored. You will receive an invoice payment link via email/SMS each month to renew your business subscription easily via Payfast.</p>
      </div>
    </div>
  );
}
