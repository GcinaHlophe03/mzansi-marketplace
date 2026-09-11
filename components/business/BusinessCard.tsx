import Link from "next/link";
import React from "react";

type BusinessCardProps = {
  business: any;
  showFeaturedBadge?: boolean;
};

export default function BusinessCard({ business, showFeaturedBadge = false }: BusinessCardProps) {
  return (
    <Link
      href={`/business/${business.id}`}
      style={{ textDecoration: "none" }}
    >
      <div className="card card-hover bg-white border border-stone-200 h-full flex flex-col" style={{ padding: 0, overflow: "hidden" }}>
        <div
          style={{
            height: "110px",
            background: "var(--green-900)",
            position: "relative",
            overflow: "hidden",
            flexShrink: 0
          }}
        >
          <img
            src={business.bannerUrl || business.bannerImageUrl || business.logoUrl || "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=400&q=80"}
            alt={business.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=400&q=80";
            }}
          />
        </div>
        <div style={{ padding: "0.875rem", display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: "0.5rem",
            }}
          >
            <h3
              style={{
                fontWeight: 700,
                fontSize: "0.925rem",
                color: "var(--stone-900)",
              }}
              className="truncate"
            >
              {business.name}
            </h3>
            {business.isVerified && (
              <span className="badge badge-green text-xs flex-shrink-0">✓ Verified</span>
            )}
            {!business.isVerified && showFeaturedBadge && business.isFeatured && (
               <span className="badge badge-gold text-xs flex-shrink-0">⭐ Featured</span>
            )}
          </div>
          <p
            style={{
              fontSize: "0.8rem",
              color: "var(--muted)",
              marginTop: "0.25rem",
              lineHeight: 1.4,
            }}
            className="line-clamp-2"
          >
            {business.description || "Local business serving the community."}
          </p>
          
          <div style={{ marginTop: "auto", paddingTop: "0.5rem" }}>
             {/* Rating and Reviews (optional logic) */}
             {(business.rating > 0) && (
              <div className="flex items-center gap-1 mt-1 mb-1">
                <span className="text-yellow-500 text-xs">★</span>
                <span className="text-xs font-bold text-stone-700">{business.rating.toFixed(1)}</span>
                <span className="text-xs text-stone-400">({business.reviewCount || 0})</span>
              </div>
            )}
            <p
              style={{
                fontSize: "0.75rem",
                color: "var(--muted)",
              }}
              className="truncate flex items-center gap-1"
            >
              📍 {[business.city || "Durban", business.province || "KZN"].filter(Boolean).join(", ")}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
