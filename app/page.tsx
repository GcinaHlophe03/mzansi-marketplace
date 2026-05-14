"use client";

import Link from "next/link";
import { useCategories } from "@/hooks/useCategories";
import { useBusinesses } from "@/hooks/useBusinesses";

export default function HomePage() {
  const { categories, loading: categoriesLoading } = useCategories();
  const { businesses, loading: businessesLoading } = useBusinesses();

  return (
    <main className="min-h-screen bg-cream-white">
      <section className="bg-gradient-to-br from-green-900 to-green-950 text-white px-6 py-20">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">
            Discover Local Businesses in South Africa
          </h1>

          <p className="text-lg text-gray-200">
            Find trusted services, book appointments, and support local businesses.
          </p>

          <div className="flex justify-center gap-4 mt-6">
            <Link
              href="/businesses"
              className="bg-white text-black px-6 py-3 rounded font-medium"
            >
              Explore Businesses
            </Link>

            <Link
              href="/register"
              className="border border-white px-6 py-3 rounded font-medium"
            >
              List Your Business
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="max-w-4xl mx-auto">
          <input
            type="text"
            placeholder="Search for services (e.g. plumber, mechanic, salon...)"
            className="w-full border rounded-lg p-4 shadow-sm"
          />
        </div>
      </section>

      <section className="px-6 py-10 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Popular Categories</h2>

          {categoriesLoading ? (
            <p>Loading categories...</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-white border rounded-lg p-6 text-center hover:shadow cursor-pointer"
                >
                  <p className="font-medium">{cat.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Featured Businesses</h2>

          {businessesLoading ? (
            <p>Loading businesses...</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {businesses.slice(0, 6).map((business) => (
                <div
                  key={business.id}
                  className="border rounded-lg p-4 hover:shadow transition"
                >
                  <div className="h-40 bg-gray-200 rounded mb-4" />

                  <h3 className="font-semibold text-lg">{business.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {business.description}
                  </p>

                  <Link
                    href={`/business/${business.id}`}
                    className="inline-block mt-4 text-sm text-blue-600"
                  >
                    View Details →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-black text-white px-6 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-3xl font-bold">Own a Business?</h2>

          <p className="text-gray-300">
            Reach more customers and grow your business today.
          </p>

          <Link
            href="/register"
            className="inline-block mt-4 bg-white text-black px-6 py-3 rounded font-medium"
          >
            Get Started
          </Link>
        </div>
      </section>
    </main>
  );
}