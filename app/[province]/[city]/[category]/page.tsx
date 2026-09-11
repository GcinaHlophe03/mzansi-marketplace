import React from "react";
import Link from "next/link";
import { Metadata } from "next";

type Props = {
  params: Promise<{ province: string; city: string; category: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { province, city, category } = await params;
  const formattedCity = city.charAt(0).toUpperCase() + city.slice(1);
  const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1);
  const formattedProvince = province.charAt(0).toUpperCase() + province.slice(1);

  return {
    title: `Best ${formattedCategory} in ${formattedCity}, ${formattedProvince} | MzansiMarketplace`,
    description: `Find trusted, verified ${formattedCategory} businesses and service providers in ${formattedCity}, ${formattedProvince}. Read customer reviews, view pricing, and book online.`,
    openGraph: {
      title: `Top ${formattedCategory} Services in ${formattedCity} | MzansiMarketplace`,
      description: `Discover top-rated local ${formattedCategory} in ${formattedCity}, South Africa.`,
    },
  };
}

export default async function SeoLocationCategoryPage({ params }: Props) {
  const { province, city, category } = await params;
  const formattedCity = city.charAt(0).toUpperCase() + city.slice(1);
  const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1);
  const formattedProvince = province.charAt(0).toUpperCase() + province.slice(1);

  // Structured Data JSON-LD for Google Rich Results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": `${formattedCategory} in ${formattedCity}, ${formattedProvince}`,
    "description": `List of top-rated ${formattedCategory} providers in ${formattedCity}`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": `Verified ${formattedCategory} in ${formattedCity}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* SEO Hero */}
      <section className="hero-gradient text-white py-16 px-4 text-center">
        <div className="container max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-emerald-800/60 border border-emerald-500/30 rounded-full px-4 py-1 text-xs font-semibold text-emerald-300 mb-4">
            <span>📍</span> {formattedProvince} / {formattedCity} / {formattedCategory}
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Top Rated <span className="text-emerald-400">{formattedCategory}</span> in {formattedCity}
          </h1>

          <p className="text-emerald-100/90 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Find and support trusted local {formattedCategory.toLowerCase()} services in {formattedCity}, {formattedProvince}. Book appointments, compare prices, and connect directly.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="section bg-white border-b py-8">
        <div className="container max-w-5xl mx-auto flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-2 items-center text-sm font-semibold text-stone-700">
            <span>Filter results:</span>
            <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs">
              ✓ Verified Only
            </span>
          </div>
          <Link href={`/businesses?search=${encodeURIComponent(category)}&location=${encodeURIComponent(city)}`} className="btn btn-primary btn-sm">
            View All Listings in {formattedCity} →
          </Link>
        </div>
      </section>

      {/* Content directory grid */}
      <section className="section py-12">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-stone-900 mb-6">
            Popular {formattedCategory} Specialists in {formattedCity}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="card bg-white p-5 border border-stone-200 hover:border-emerald-500 transition-all shadow-sm">
                <div className="h-32 bg-stone-100 rounded-xl mb-4 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-stone-900/60 to-transparent flex items-end p-3">
                    <span className="text-white font-bold text-sm">Local Specialist #{item}</span>
                  </div>
                </div>
                <h3 className="font-bold text-stone-900 text-lg mb-1">{formattedCity} {formattedCategory} Pro #{item}</h3>
                <p className="text-xs text-stone-500 mb-3">Serving {formattedCity} and surrounding areas in {formattedProvince}.</p>
                <div className="flex items-center justify-between text-xs pt-3 border-t">
                  <span className="text-emerald-700 font-bold">⭐ 4.9 (24 reviews)</span>
                  <Link href="/businesses" className="text-emerald-800 font-semibold hover:underline">
                    View Profile →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-cream-100 rounded-3xl border border-stone-200">
            <h3 className="text-xl font-bold text-stone-900 mb-2">Are you a {formattedCategory.toLowerCase()} business owner in {formattedCity}?</h3>
            <p className="text-stone-600 text-sm mb-4">
              Get discovered organically by hundreds of local customers looking for services in {formattedCity}.
            </p>
            <Link href="/register" className="btn btn-primary">
              List Your Business For Free
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
