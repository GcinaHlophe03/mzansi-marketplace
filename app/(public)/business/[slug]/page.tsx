"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getBusinessById, BusinessResponseDto } from '@/services/businessService';
import { useAuth } from '@/hooks/useAuth';

export default function BusinessProfilePage() {
  const params = useParams();
  const id = params.slug as string;
  const { user } = useAuth();

  const [business, setBusiness] = useState<BusinessResponseDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadBusiness() {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getBusinessById(id);
        setBusiness(data);
      } catch (err: any) {
        console.error("Failed loading business details", err);
        setError("Failed to load business profile. It may not exist or has been removed.");
      } finally {
        setLoading(false);
      }
    }
    loadBusiness();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        {/* Skeleton Hero */}
        <div className="h-64 md:h-80 skeleton w-full"></div>
        
        <div className="container px-4 sm:px-6 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header Skeleton */}
            <div className="-mt-20 bg-white rounded-2xl shadow-lg p-6 md:p-10 mb-8 border border-border">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-24 h-24 md:w-32 md:h-32 skeleton rounded-2xl shadow-sm"></div>
                <div className="flex-1 space-y-4 pt-2">
                  <div className="skeleton h-10 w-3/4 rounded"></div>
                  <div className="skeleton h-6 w-1/2 rounded"></div>
                  <div className="flex gap-2">
                    <div className="skeleton h-8 w-24 rounded-full"></div>
                    <div className="skeleton h-8 w-24 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div className="skeleton h-48 w-full rounded-2xl"></div>
                <div className="skeleton h-64 w-full rounded-2xl"></div>
              </div>
              <div className="space-y-6">
                <div className="skeleton h-64 w-full rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !business) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="card max-w-md w-full text-center p-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 text-red-500 rounded-full mb-4">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Profile Not Found</h2>
          <p className="text-stone-500 mb-6">{error || "The business you're looking for doesn't exist."}</p>
          <Link href="/businesses" className="btn btn-primary">
            Browse Businesses
          </Link>
        </div>
      </main>
    );
  }

  // Define isVerified and other properties that might not be in DTO strictly yet but are in DB
  const isVerified = (business as any).isVerified;
  const rating = (business as any).rating || 0;
  const reviewCount = (business as any).reviewCount || 0;
  
  const themeColor = (business as any).themeColor || '#16a34a'; // default green-600
  const bannerUrl = (business as any).bannerImageUrl;

  return (
    <main className="min-h-screen bg-background">
      {/* Cover Image Area */}
      <div className="h-64 md:h-80 w-full relative bg-cover bg-center" style={{ backgroundColor: bannerUrl ? 'transparent' : themeColor, backgroundImage: bannerUrl ? `url(${bannerUrl})` : 'none' }}>
        {!bannerUrl && <div className="absolute inset-0 hero-pattern opacity-30"></div>}
      </div>
      
      <div className="container px-4 sm:px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header Card */}
          <div className="relative -mt-24 md:-mt-32 bg-white rounded-2xl shadow-xl p-6 md:p-10 mb-8 border border-border z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
                {/* Logo or Initial */}
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl shadow-md border-4 border-white flex items-center justify-center text-4xl md:text-5xl font-bold flex-shrink-0 bg-white" style={{ color: themeColor }}>
                  {business.name.charAt(0).toUpperCase()}
                </div>
                
                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900">{business.name}</h1>
                    {isVerified && (
                      <span className="badge bg-green-50 text-green-700 border border-green-200 py-1">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Verified Business
                      </span>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap items-center text-stone-600 gap-x-6 gap-y-2 mt-2">
                    <div className="flex items-center gap-1.5 font-medium">
                      <span className="text-yellow-500 text-lg">★</span>
                      <span className="text-stone-900 font-bold">{rating > 0 ? rating.toFixed(1) : 'New'}</span>
                      <span className="text-stone-500 text-sm">({reviewCount} reviews)</span>
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-sm">
                      <svg className="w-5 h-5 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {[business.city, business.province].filter(Boolean).join(', ')}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 w-full md:w-auto">
                {user ? (
                  <>
                    <button className="btn btn-outline flex-1 md:flex-none">
                      <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      Save
                    </button>
                    <button className="btn text-white flex-1 md:flex-none shadow-md hover:shadow-lg" style={{ backgroundColor: themeColor, borderColor: themeColor }}>
                      <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      Message
                    </button>
                  </>
                ) : (
                  <Link href="/login" className="btn text-white w-full shadow-md" style={{ backgroundColor: themeColor, borderColor: themeColor }}>
                    Sign in to Contact
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content (Left Column) */}
            <div className="md:col-span-2 space-y-8">
              {/* About Section */}
              <section className="card">
                <h2 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  About {business.name}
                </h2>
                <div className="prose prose-stone max-w-none">
                  <p className="text-stone-600 whitespace-pre-line leading-relaxed">
                    {business.description || "No description provided by the business owner yet."}
                  </p>
                </div>
              </section>

              {/* Products/Services Section */}
              <section className="card">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Services & Products
                  </h2>
                </div>
                
                <div className="bg-stone-50 rounded-xl p-8 text-center border border-dashed border-stone-300">
                  <svg className="w-12 h-12 text-stone-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  <p className="text-stone-600">This business hasn't listed any products or services yet.</p>
                </div>
              </section>

              {/* Reviews Section */}
              <section className="card">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                    Reviews
                  </h2>
                  <button className="text-sm font-semibold text-green-700 hover:text-green-800">
                    Write a Review
                  </button>
                </div>

                <div className="bg-stone-50 rounded-xl p-8 text-center border border-dashed border-stone-300">
                  <p className="text-stone-600 mb-2">No reviews yet.</p>
                  <p className="text-sm text-stone-500">Be the first to share your experience!</p>
                </div>
              </section>
            </div>

            {/* Sidebar (Right Column) */}
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="card">
                <h3 className="font-bold text-stone-900 mb-4 text-lg">Contact Information</h3>
                
                <div className="space-y-4">
                  {business.phoneNumber && (
                    <div className="flex items-start gap-3">
                      <div className="bg-green-50 p-2 rounded-lg text-green-700">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-0.5">Phone</p>
                        <a href={`tel:${business.phoneNumber}`} className="text-stone-900 hover:text-green-700 font-medium transition-colors">
                          {business.phoneNumber}
                        </a>
                      </div>
                    </div>
                  )}

                  {business.email && (
                    <div className="flex items-start gap-3">
                      <div className="bg-green-50 p-2 rounded-lg text-green-700">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-0.5">Email</p>
                        <a href={`mailto:${business.email}`} className="text-stone-900 hover:text-green-700 font-medium transition-colors break-all">
                          {business.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {business.address && (
                    <div className="flex items-start gap-3">
                      <div className="bg-green-50 p-2 rounded-lg text-green-700">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-0.5">Address</p>
                        <p className="text-stone-900 font-medium">
                          {business.address}<br/>
                          {business.city}, {business.province}
                        </p>
                      </div>
                    </div>
                  )}

                  {business.websiteUrl && (
                    <div className="flex items-start gap-3">
                      <div className="bg-green-50 p-2 rounded-lg text-green-700">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-0.5">Website</p>
                        <a href={business.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-green-700 hover:text-green-800 font-medium transition-colors break-all">
                          {business.websiteUrl.replace(/^https?:\/\//, '')}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Social Links */}
                {(business.facebookUrl || business.instagramUrl) && (
                  <div className="mt-6 pt-6 border-t border-border flex gap-3">
                    {business.facebookUrl && (
                      <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-[#1877F2] hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                      </a>
                    )}
                    {business.instagramUrl && (
                      <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-[#E4405F] hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                        </svg>
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Map/Location Placeholder */}
              <div className="card overflow-hidden p-0">
                <div className="h-48 bg-stone-200 relative flex items-center justify-center">
                  <div className="text-stone-500 flex flex-col items-center">
                    <svg className="w-8 h-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    <span>Map View Coming Soon</span>
                  </div>
                </div>
                <div className="p-4 bg-stone-50 border-t border-border">
                  <p className="text-sm text-stone-600 font-medium">
                    {business.address}, {business.city}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}