"use client";

import Link from "next/link";
import { useCategories } from "@/hooks/useCategories";
import { useBusinesses } from "@/hooks/useBusinesses";

const CATEGORY_ICONS: Record<string, string> = {
  Electronics: "💻",
  Automotive: "🚗",
  "Home Services": "🏠",
  Food: "🍔",
  Health: "💊",
  Fashion: "👗",
  Beauty: "💄",
  Education: "📚",
  Finance: "💰",
  Sports: "⚽",
};

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: "🔍",
    title: "Search & Discover",
    desc: "Browse thousands of local businesses by category, location, or keyword.",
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
    desc: "Book appointments or purchase products with ease — all in one place.",
  },
];

const PLANS = [
  {
    name: "Basic",
    price: 99,
    badge: null,
    color: "var(--stone-700)",
    features: [
      "Business profile listing",
      "Up to 5 products/services",
      "Customer messaging",
      "Basic analytics",
      "Standard support",
    ],
  },
  {
    name: "Intermediate",
    price: 199,
    badge: "Most Popular",
    color: "var(--green-700)",
    popular: true,
    features: [
      "Everything in Basic",
      "Up to 25 products/services",
      "Featured in search results",
      "Detailed analytics & insights",
      "Priority support",
      "Booking management",
    ],
  },
  {
    name: "Premium",
    price: 299,
    badge: "Best Value",
    color: "#92400e",
    features: [
      "Everything in Intermediate",
      "Unlimited products/services",
      "Top placement in search",
      "Advanced analytics dashboard",
      "Dedicated account manager",
      "Custom branding options",
      "API access",
    ],
  },
];

export default function HomePage() {
  const { categories, loading: categoriesLoading } = useCategories();
  const { businesses, loading: businessesLoading } = useBusinesses();

  const featured = Array.isArray(businesses) ? businesses.slice(0, 6) : [];

  return (
    <main>
      {/* ========= HERO ========= */}
      <section
        className="hero-gradient hero-pattern"
        style={{ padding: "5rem 1.5rem 4rem", position: "relative", overflow: "hidden" }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "rgba(34,197,94,0.06)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            left: "-80px",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "rgba(34,197,94,0.04)",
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
              marginBottom: "1.5rem",
              color: "var(--green-400)",
              fontSize: "0.85rem",
              fontWeight: 600,
            }}
          >
            <span>🇿🇦</span> South Africa&apos;s #1 Local Business Marketplace
          </div>

          <h1
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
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
              fontSize: "1.125rem",
              color: "rgba(255,255,255,0.75)",
              maxWidth: "560px",
              margin: "0 auto 2.5rem",
              lineHeight: 1.7,
            }}
          >
            Find trusted services, book appointments, buy local products, and support
            entrepreneurs across South Africa.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <Link href="/businesses" className="btn btn-white btn-lg">
              🔍 Explore Businesses
            </Link>
            <Link href="/register" className="btn btn-outline btn-lg" style={{
              borderColor: "rgba(255,255,255,0.5)",
              color: "#ffffff",
            }}>
              List Your Business
            </Link>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "3rem",
              marginTop: "3.5rem",
              paddingTop: "2.5rem",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              flexWrap: "wrap",
            }}
          >
            {[
              { n: "500+", label: "Businesses" },
              { n: "10k+", label: "Happy Customers" },
              { n: "9", label: "Provinces" },
              { n: "4.8★", label: "Average Rating" },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "#ffffff" }}>
                  {s.n}
                </div>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========= SEARCH BAR ========= */}
      <section style={{ background: "var(--cream-100)", padding: "1.5rem" }}>
        <div className="container-sm">
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <input
              type="text"
              placeholder="Search for services, businesses or categories..."
              className="input"
              style={{ flex: 1 }}
            />
            <Link href="/businesses" className="btn btn-primary" style={{ whiteSpace: "nowrap" }}>
              Search
            </Link>
          </div>
        </div>
      </section>

      {/* ========= CATEGORIES ========= */}
      <section className="section" style={{ background: "#ffffff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2
              style={{
                fontSize: "2rem",
                fontWeight: 800,
                color: "var(--stone-900)",
                letterSpacing: "-0.02em",
              }}
            >
              Browse by Category
            </h2>
            <p style={{ color: "var(--muted)", marginTop: "0.5rem" }}>
              Find exactly what you need in your area
            </p>
          </div>

          {categoriesLoading ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                gap: "1rem",
              }}
            >
              {Array(8).fill(0).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: "90px" }} />
              ))}
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                gap: "1rem",
              }}
            >
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/businesses?category=${cat.id}`}
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="card card-hover"
                    style={{ textAlign: "center", padding: "1.5rem 1rem", cursor: "pointer" }}
                  >
                    <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
                      {CATEGORY_ICONS[cat.name] || "🏪"}
                    </div>
                    <p
                      style={{
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "var(--stone-900)",
                      }}
                    >
                      {cat.name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ========= FEATURED BUSINESSES ========= */}
      <section className="section" style={{ background: "var(--cream-white)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "2rem",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: "var(--stone-900)",
                  letterSpacing: "-0.02em",
                }}
              >
                Featured Businesses
              </h2>
              <p style={{ color: "var(--muted)", marginTop: "0.25rem" }}>
                Top-rated businesses near you
              </p>
            </div>
            <Link href="/businesses" className="btn btn-outline">
              View All →
            </Link>
          </div>

          {businessesLoading ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: "200px" }} />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "4rem 2rem",
                color: "var(--muted)",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🏪</div>
              <p>No businesses listed yet. Be the first!</p>
              <Link href="/register" className="btn btn-primary" style={{ marginTop: "1rem" }}>
                List Your Business
              </Link>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {featured.map((business) => (
                <Link
                  key={business.id}
                  href={`/business/${business.id}`}
                  style={{ textDecoration: "none" }}
                >
                  <div className="card card-hover" style={{ padding: 0, overflow: "hidden" }}>
                    {/* Banner */}
                    <div
                      style={{
                        height: "120px",
                        background: "linear-gradient(135deg, var(--green-900), var(--green-700))",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "2.5rem",
                      }}
                    >
                      🏪
                    </div>
                    <div style={{ padding: "1.25rem" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                        }}
                      >
                        <h3
                          style={{
                            fontWeight: 700,
                            fontSize: "1rem",
                            color: "var(--stone-900)",
                          }}
                        >
                          {business.name}
                        </h3>
                        <span className="badge badge-green">✓ Verified</span>
                      </div>
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--muted)",
                          marginTop: "0.4rem",
                          lineHeight: 1.5,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {business.description || "Local business serving the community."}
                      </p>
                      {(business.city || business.province) && (
                        <p
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--muted)",
                            marginTop: "0.75rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.25rem",
                          }}
                        >
                          📍 {[business.city, business.province].filter(Boolean).join(", ")}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ========= HOW IT WORKS ========= */}
      <section className="section" style={{ background: "var(--green-950)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontSize: "2rem",
                fontWeight: 800,
                color: "#ffffff",
                letterSpacing: "-0.02em",
              }}
            >
              How It Works
            </h2>
            <p style={{ color: "rgba(255,255,255,0.6)", marginTop: "0.5rem" }}>
              Three simple steps to connect with local businesses
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "2rem",
            }}
          >
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "1rem",
                  padding: "2rem",
                }}
              >
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--green-400)",
                    letterSpacing: "0.1em",
                    marginBottom: "1rem",
                  }}
                >
                  STEP {item.step}
                </div>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{item.icon}</div>
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "#ffffff",
                    marginBottom: "0.5rem",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========= PRICING ========= */}
      <section className="section" style={{ background: "#ffffff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontSize: "2rem",
                fontWeight: 800,
                color: "var(--stone-900)",
                letterSpacing: "-0.02em",
              }}
            >
              Business Subscription Plans
            </h2>
            <p style={{ color: "var(--muted)", marginTop: "0.5rem" }}>
              Choose the plan that grows with your business
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              maxWidth: "960px",
              margin: "0 auto",
            }}
          >
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`plan-card${plan.popular ? " popular" : ""}`}
                style={{ position: "relative" }}
              >
                {plan.badge && (
                  <div
                    style={{
                      position: "absolute",
                      top: "-12px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: plan.popular ? "var(--green-700)" : "#92400e",
                      color: "#ffffff",
                      padding: "0.25rem 0.875rem",
                      borderRadius: "9999px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {plan.badge}
                  </div>
                )}

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div
                    style={{
                      width: "2.5rem",
                      height: "2.5rem",
                      borderRadius: "0.625rem",
                      background: plan.popular ? "var(--green-100)" : "var(--cream-100)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.25rem",
                    }}
                  >
                    {plan.name === "Basic" ? "🌱" : plan.name === "Intermediate" ? "🌿" : "🏆"}
                  </div>
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      color: "var(--stone-900)",
                    }}
                  >
                    {plan.name}
                  </h3>
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <div className="plan-price">
                    <span className="plan-currency">R</span>
                    {plan.price}
                  </div>
                  <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                    per month
                  </p>
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem" }}>
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.4rem 0",
                        fontSize: "0.875rem",
                        color: "var(--stone-700)",
                      }}
                    >
                      <span style={{ color: "var(--green-600)", fontWeight: 700 }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={`btn ${plan.popular ? "btn-primary" : "btn-outline"}`}
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========= CTA ========= */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--green-900) 0%, var(--green-800) 100%)",
          padding: "5rem 1.5rem",
          textAlign: "center",
        }}
      >
        <div className="container-sm">
          <h2
            style={{
              fontSize: "2.25rem",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              marginBottom: "1rem",
            }}
          >
            Own a Business?
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: "1.1rem",
              marginBottom: "2rem",
              lineHeight: 1.7,
            }}
          >
            Join thousands of South African business owners growing their customer base
            on MzansiMarketplace. Start from as little as R99/month.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/register" className="btn btn-white btn-lg">
              🚀 List Your Business
            </Link>
            <Link
              href="/businesses"
              className="btn btn-lg"
              style={{ borderColor: "rgba(255,255,255,0.4)", color: "#ffffff", border: "2px solid rgba(255,255,255,0.4)" }}
            >
              Browse First
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}