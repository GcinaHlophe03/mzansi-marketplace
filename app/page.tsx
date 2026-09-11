"use client";

import Link from "next/link";
import BusinessCard from "@/components/business/BusinessCard";
import { useCategories } from "@/hooks/useCategories";
import { useBusinesses } from "@/hooks/useBusinesses";

const CATEGORY_VISUALS: Record<string, { icon: string; image: string }> = {
  Electronics: {
    icon: "💻",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=400&q=80",
  },
  Automotive: {
    icon: "🚗",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=400&q=80",
  },
  "Home Services": {
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80",
  },
  Food: {
    icon: "🍔",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80",
  },
  Health: {
    icon: "💊",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=400&q=80",
  },
  Fashion: {
    icon: "👗",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80",
  },
  Beauty: {
    icon: "💄",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=80",
  },
  Education: {
    icon: "📚",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=80",
  },
};

const DEFAULT_CAT_IMAGE = "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=400&q=80";

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: "🔍",
    title: "Search & Discover",
    desc: "Browse local businesses by category, location, or keyword.",
  },
  {
    step: "02",
    icon: "📞",
    title: "Connect Directly",
    desc: "View business profiles, contact owners, and read authentic reviews.",
  },
  {
    step: "03",
    icon: "📅",
    title: "Book & Buy",
    desc: "Book appointments or purchase products with ease.",
  },
];

const PLANS = [
  {
    name: "Free Listing",
    price: 0,
    badge: "Start Free",
    popular: false,
    features: [
      "Basic business profile",
      "Up to 3 products/services",
      "Contact information",
      "Customer reviews",
      "Standard listing",
    ],
  },
  {
    name: "Basic",
    price: 99,
    badge: null,
    popular: false,
    features: [
      "Business profile listing",
      "Up to 10 products/services",
      "Customer messaging",
      "Basic analytics",
      "Standard support",
    ],
  },
  {
    name: "Growth",
    price: 199,
    badge: "Most Popular",
    popular: true,
    features: [
      "Everything in Basic",
      "Up to 30 products/services",
      "Featured placement in search",
      "Detailed analytics & leads",
      "Priority WhatsApp support",
      "Booking management",
    ],
  },
  {
    name: "Pro",
    price: 299,
    badge: "Best Value",
    popular: false,
    features: [
      "Everything in Growth",
      "Unlimited products/services",
      "Top placement in Durban & Joburg",
      "Advanced analytics dashboard",
      "Dedicated account manager",
      "Promotions & custom branding",
    ],
  },
];

export default function HomePage() {
  const { categories, loading: categoriesLoading } = useCategories();
  const { businesses, loading: businessesLoading } = useBusinesses();

  const featured = Array.isArray(businesses) ? businesses.slice(0, 8) : [];

  return (
    <main className="overflow-x-hidden">
      {/* ========= PROMOTION BANNERS HEADER CAROUSEL ========= */}
      <section style={{ background: "var(--green-950)", padding: "0.75rem 1rem", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div className="container flex items-center justify-between gap-4 text-xs sm:text-sm text-emerald-100">
          <div className="flex items-center gap-2 overflow-hidden truncate">
            <span className="bg-amber-500 text-stone-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">Promo</span>
            <span className="font-semibold text-white">🔥 Special Offers & Sales:</span>
            <span className="truncate opacity-90">Get up to 20% off local Durban home services & salon packages this week!</span>
          </div>
          <Link href="/businesses?promo=true" className="underline font-bold hover:text-white flex-shrink-0 text-xs">
            View Promos →
          </Link>
        </div>
      </section>

      {/* ========= HERO ========= */}
      <section
        className="hero-gradient"
        style={{ padding: "4rem 1rem 3.5rem", position: "relative", overflow: "hidden" }}
      >
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "350px",
            height: "350px",
            borderRadius: "50%",
            background: "rgba(34,197,94,0.06)",
            pointerEvents: "none",
          }}
        />

        <div className="container" style={{ textAlign: "center", position: "relative" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(34,197,94,0.15)",
              border: "1px solid rgba(34,197,94,0.3)",
              borderRadius: "9999px",
              padding: "0.375rem 1rem",
              marginBottom: "1.25rem",
              color: "var(--green-400)",
              fontSize: "0.85rem",
              fontWeight: 600,
            }}
          >
            <span>🇿🇦</span> South Africa&apos;s #1 Local Business Marketplace
          </div>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              marginBottom: "1.25rem",
            }}
          >
            Discover Amazing Local
            <br />
            <span style={{ color: "var(--green-400)" }}>South African Businesses</span>
          </h1>

          <p
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,0.75)",
              maxWidth: "560px",
              margin: "0 auto 2rem",
              lineHeight: 1.6,
            }}
          >
            Find trusted services in Durban, Johannesburg, Cape Town and nationwide. Support local entrepreneurs today.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "0.75rem",
              flexWrap: "wrap",
            }}
          >
            <Link href="/businesses" className="btn btn-white btn-lg">
              🔍 Explore Businesses
            </Link>
            <Link
              href="/register"
              className="btn btn-outline btn-lg"
              style={{
                borderColor: "rgba(255,255,255,0.5)",
                color: "#ffffff",
              }}
            >
              List Your Business
            </Link>
          </div>
        </div>
      </section>

      {/* ========= SEARCH BAR ========= */}
      <section style={{ background: "var(--cream-100)", padding: "1.25rem 1rem" }}>
        <div className="container-sm">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;
              const input = form.elements.namedItem("query") as HTMLInputElement;
              if (input?.value) {
                window.location.href = `/search?q=${encodeURIComponent(input.value)}`;
              }
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="text"
              name="query"
              placeholder="Search for plumbers, electricians, salons, caterers..."
              className="input flex-1"
            />
            <button type="submit" className="btn btn-primary w-full sm:w-auto justify-center">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* ========= CATEGORIES ========= */}
      <section className="section" style={{ background: "#ffffff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                color: "var(--stone-900)",
                letterSpacing: "-0.02em",
              }}
            >
              Browse Top Categories
            </h2>
            <p style={{ color: "var(--muted)", marginTop: "0.25rem", fontSize: "0.9rem" }}>
              Explore featured industries and local services
            </p>
          </div>

          {categoriesLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="skeleton h-28 rounded-2xl" />
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4">
                {categories.slice(0, 6).map((cat) => {
                  const visual = CATEGORY_VISUALS[cat.name] || {
                    icon: "🏪",
                    image: DEFAULT_CAT_IMAGE,
                  };

                  return (
                    <Link
                      key={cat.id}
                      href={`/businesses?category=${cat.id}`}
                      style={{ textDecoration: "none" }}
                    >
                      <div
                        className="card card-hover"
                        style={{
                          padding: 0,
                          overflow: "hidden",
                          position: "relative",
                          height: "120px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "flex-end",
                        }}
                      >
                        <img
                          src={visual.image}
                          alt={cat.name}
                          style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = DEFAULT_CAT_IMAGE;
                          }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background: "linear-gradient(to top, rgba(12,10,9,0.85) 0%, rgba(12,10,9,0.15) 100%)",
                          }}
                        />
                        <div
                          style={{
                            position: "relative",
                            zIndex: 10,
                            padding: "0.875rem",
                            color: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                          }}
                        >
                          <span style={{ fontSize: "1.35rem" }}>{visual.icon}</span>
                          <p style={{ fontWeight: 700, fontSize: "0.95rem", color: "#ffffff", margin: 0 }} className="truncate">
                            {cat.name}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="text-center mt-6">
                <Link href="/categories" className="btn btn-outline btn-md">
                  See All Categories →
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ========= COMPACT FEATURED BUSINESS TILES ========= */}
      <section className="section" style={{ background: "var(--cream-white)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: "1.75rem",
                  fontWeight: 800,
                  color: "var(--stone-900)",
                  letterSpacing: "-0.02em",
                }}
              >
                Featured Businesses
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
                Top-rated local services near you
              </p>
            </div>
            <Link href="/businesses" className="btn btn-outline btn-sm">
              View All →
            </Link>
          </div>

          {businessesLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array(8).fill(0).map((_, i) => (
                <div key={i} className="skeleton h-44 rounded-2xl" />
              ))}
            </div>
          ) : (
            /* Slightly smaller compact tiles */
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {featured.map((business: any) => (
                <BusinessCard key={business.id} business={business} showFeaturedBadge={false} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ========= CLEAN MODERN PRICING OPTIONS ========= */}
      <section className="section" style={{ background: "#ffffff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                color: "var(--stone-900)",
                letterSpacing: "-0.02em",
              }}
            >
              Simple Business Pricing
            </h2>
            <p style={{ color: "var(--muted)", marginTop: "0.25rem", fontSize: "0.9rem" }}>
              Choose a plan to grow your business across Durban & SA
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PLANS.filter((p) => p.price > 0).map((plan) => (
              <div
                key={plan.name}
                className={`card flex flex-col justify-between ${plan.popular ? "border-2 border-emerald-600 shadow-md bg-emerald-50/20" : "border border-stone-200"}`}
                style={{ padding: "1.75rem" }}
              >
                <div>
                  {plan.badge && (
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold mb-3 ${plan.popular ? "bg-emerald-700 text-white" : "bg-stone-100 text-stone-700"}`}>
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="font-bold text-lg text-stone-900 mb-1">{plan.name} Plan</h3>
                  <div className="flex items-baseline gap-1 my-3">
                    <span className="text-sm font-semibold text-stone-500">R</span>
                    <span className="text-3.5xl font-extrabold text-stone-900">{plan.price}</span>
                    <span className="text-xs text-stone-400">/mo</span>
                  </div>

                  <ul className="space-y-2 text-xs text-stone-600 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/register"
                  className={`btn w-full justify-center text-xs py-2.5 ${plan.popular ? "btn-primary" : "btn-outline"}`}
                >
                  Choose {plan.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}