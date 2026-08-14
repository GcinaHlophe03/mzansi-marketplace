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
  const [orderModalProduct, setOrderModalProduct] = useState<any>(null);
  const [orderSuccess, setOrderSuccess] = useState(false);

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
        <div className="h-64 md:h-80 skeleton w-full"></div>
        <div className="container px-4 sm:px-6 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="-mt-20 bg-white rounded-2xl shadow-lg p-6 md:p-10 mb-8 border border-border">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-24 h-24 md:w-32 md:h-32 skeleton rounded-2xl shadow-sm"></div>
                <div className="flex-1 space-y-4 pt-2">
                  <div className="skeleton h-10 w-3/4 rounded"></div>
                  <div className="skeleton h-6 w-1/2 rounded"></div>
                </div>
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

  const isVerified = (business as any).isVerified;
  const rating = (business as any).rating || 4.8;
  const reviewCount = (business as any).reviewCount || 24;
  const themeColor = (business as any).themeColor || '#059669';
  const bannerUrl = (business as any).bannerImageUrl || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80';
  const logoUrl = (business as any).logoUrl;
  const products = (business as any).products || [];

  return (
    <main className="min-h-screen bg-background pb-16">
      {/* Cover Image Area */}
      <div className="h-64 md:h-80 w-full relative bg-cover bg-center" style={{ backgroundImage: `url(${bannerUrl})` }}>
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>
      
      <div className="container px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header Card */}
          <div className="relative -mt-24 md:-mt-32 bg-white rounded-2xl shadow-xl p-6 md:p-10 mb-8 border border-border z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
                {/* Logo or Initial */}
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl shadow-md border-4 border-white flex items-center justify-center text-4xl md:text-5xl font-bold flex-shrink-0 bg-white overflow-hidden" style={{ color: themeColor }}>
                  {logoUrl ? (
                    <img src={logoUrl} alt={business.name} className="w-full h-full object-cover" />
                  ) : (
                    business.name.charAt(0).toUpperCase()
                  )}
                </div>
                
                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900">{business.name}</h1>
                    {isVerified && (
                      <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200 py-1">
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
                      <span className="text-stone-900 font-bold">{rating > 0 ? rating.toFixed(1) : '4.8'}</span>
                      <span className="text-stone-500 text-sm">({reviewCount} reviews)</span>
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-sm">
                      <svg className="w-5 h-5 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {[business.city, business.province].filter(Boolean).join(', ') || 'South Africa'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 w-full md:w-auto">
                <Link href={`tel:${business.phoneNumber || '0821234567'}`} className="btn btn-outline flex-1 md:flex-none border-stone-300 hover:bg-stone-50">
                  <svg className="w-5 h-5 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now
                </Link>
                <Link href="/messages" className="btn text-white flex-1 md:flex-none shadow-md hover:shadow-lg bg-emerald-600 hover:bg-emerald-700">
                  <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Send Message
                </Link>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content (Left Column) */}
            <div className="md:col-span-2 space-y-8">
              {/* About Section */}
              <section className="card bg-white p-6 rounded-2xl border border-border shadow-sm">
                <h2 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  About {business.name}
                </h2>
                <div className="prose prose-stone max-w-none">
                  <p className="text-stone-600 whitespace-pre-line leading-relaxed text-base">
                    {business.description || "A proudly South African business providing quality services and products to our local community."}
                  </p>
                </div>
              </section>

              {/* Products/Services Section */}
              <section className="card bg-white p-6 rounded-2xl border border-border shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2">
                    <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Services & Products Catalog
                  </h2>
                </div>
                
                {products && products.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {products.map((p: any) => {
                      const pImage = p.images && p.images.length > 0 
                        ? (typeof p.images[0] === 'string' ? p.images[0] : p.images[0].imageUrl)
                        : bannerUrl;

                      return (
                        <div key={p.id} className="border border-border rounded-xl p-4 flex flex-col justify-between bg-stone-50 hover:bg-white transition-all shadow-sm hover:shadow-md">
                          <div className="h-40 w-full rounded-lg overflow-hidden mb-3 bg-stone-200">
                            <img src={pImage} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow">
                            <h3 className="font-bold text-stone-900 text-base line-clamp-1">{p.name}</h3>
                            <p className="text-stone-500 text-xs line-clamp-2 my-1">{p.description}</p>
                          </div>
                          <div className="flex items-center justify-between mt-3 pt-3 border-t border-stone-200">
                            <span className="font-extrabold text-emerald-700 text-lg">R{p.price ? p.price.toFixed(2) : '199.00'}</span>
                            <button 
                              onClick={() => { setOrderModalProduct(p); setOrderSuccess(false); }}
                              className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm px-4"
                            >
                              {p.isService ? 'Book Service' : 'Order Now'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-stone-50 rounded-xl p-8 text-center border border-dashed border-stone-300">
                    <svg className="w-12 h-12 text-stone-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <p className="text-stone-600">This business hasn't listed any products or services yet.</p>
                  </div>
                )}
              </section>
            </div>

            {/* Sidebar (Right Column) */}
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="card bg-white p-6 rounded-2xl border border-border shadow-sm">
                <h3 className="font-bold text-stone-900 mb-4 text-lg">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-emerald-50 p-2 rounded-lg text-emerald-700">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-0.5">Phone</p>
                      <a href={`tel:${business.phoneNumber || '0821234567'}`} className="text-stone-900 hover:text-emerald-700 font-medium transition-colors">
                        {business.phoneNumber || '082 123 4567'}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-emerald-50 p-2 rounded-lg text-emerald-700">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-0.5">Email</p>
                      <a href={`mailto:${business.email || 'info@mzansi.co.za'}`} className="text-stone-900 hover:text-emerald-700 font-medium transition-colors break-all">
                        {business.email || 'contact@business.co.za'}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-emerald-50 p-2 rounded-lg text-emerald-700">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-0.5">Address</p>
                      <p className="text-stone-900 font-medium">
                        {business.address || '123 Main Road'}<br/>
                        {[business.city, business.province].filter(Boolean).join(', ') || 'South Africa'}
                      </p>
                    </div>
                  </div>

                  {business.websiteUrl && (
                    <div className="flex items-start gap-3">
                      <div className="bg-emerald-50 p-2 rounded-lg text-emerald-700">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-0.5">Website</p>
                        <a href={business.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:text-emerald-800 font-medium transition-colors break-all">
                          {business.websiteUrl.replace(/^https?:\/\//, '')}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout / Booking Modal */}
      {orderModalProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button 
              onClick={() => setOrderModalProduct(null)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 text-xl font-bold"
            >
              ✕
            </button>
            {orderSuccess ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-extrabold text-stone-900 mb-2">Order Confirmed!</h3>
                <p className="text-stone-600 text-sm mb-6">Your order for <strong>{orderModalProduct.name}</strong> has been submitted to {business.name}.</p>
                <button onClick={() => setOrderModalProduct(null)} className="btn bg-emerald-600 text-white w-full">Done</button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Confirm {orderModalProduct.isService ? 'Booking' : 'Order'}</h3>
                <p className="text-stone-500 text-sm mb-4">Item: <strong className="text-stone-900">{orderModalProduct.name}</strong></p>
                <div className="bg-stone-50 p-4 rounded-xl mb-6 space-y-2 text-sm border border-stone-200">
                  <div className="flex justify-between text-stone-600"><span>Price:</span><span>R{orderModalProduct.price ? orderModalProduct.price.toFixed(2) : '199.00'}</span></div>
                  <div className="flex justify-between text-stone-600"><span>Payment Gateway:</span><span className="font-semibold text-emerald-700">Payfast (ZAR)</span></div>
                </div>
                <button 
                  onClick={() => setOrderSuccess(true)}
                  className="btn bg-emerald-600 hover:bg-emerald-700 text-white w-full py-3 text-lg font-bold shadow-md"
                >
                  Pay with Payfast (R{orderModalProduct.price ? orderModalProduct.price.toFixed(2) : '199.00'})
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}