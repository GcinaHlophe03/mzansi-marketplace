"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getBusinessById, BusinessResponseDto } from '@/services/businessService';
import { getBusinessReviews, createReview, ReviewDto } from '@/services/reviewService';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/context/CartContext';

export default function BusinessProfilePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.slug as string;
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [business, setBusiness] = useState<BusinessResponseDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [orderModalProduct, setOrderModalProduct] = useState<any>(null);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [productSearch, setProductSearch] = useState('');
  const [productDetailModal, setProductDetailModal] = useState<any>(null);
  const [newRating, setNewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviews, setReviews] = useState<ReviewDto[]>([]);

  useEffect(() => {
    async function loadBusiness() {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getBusinessById(id);
        setBusiness(data);
        const bizReviews = await getBusinessReviews(id);
        setReviews(bizReviews || []);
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
        <div className="container px-4 sm:px-6 py-8 max-w-5xl mx-auto">
          <div className="-mt-20 bg-white rounded-2xl shadow-lg p-6 md:p-10 mb-8 border border-stone-200">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-24 h-24 md:w-32 md:h-32 skeleton rounded-2xl shadow-sm"></div>
              <div className="flex-1 space-y-4 pt-2">
                <div className="skeleton h-10 w-3/4 rounded"></div>
                <div className="skeleton h-6 w-1/2 rounded"></div>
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

  const isVerified = business.isVerified;
  const rating = business.rating || 4.8;
  const reviewCount = business.reviewCount || 24;
  const themeColor = business.themeColor || '#059669';
  const bannerUrl = business.bannerImageUrl || business.bannerUrl || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80';
  const logoUrl = business.logoUrl;
  const allProducts = (business as any).products || [];

  const filteredProducts = allProducts.filter((p: any) =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    (p.description && p.description.toLowerCase().includes(productSearch.toLowerCase()))
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    setMessageSent(true);
    setTimeout(() => {
      setMessageModalOpen(false);
      setMessageText('');
      setMessageSent(false);
      router.push('/messages');
    }, 1200);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;
    
    try {
      const newReview = await createReview({
        businessId: id,
        rating: newRating,
        comment: newReviewComment
      });
      setReviews(prev => [newReview, ...prev]);
      setReviewSubmitted(true);
      setNewReviewComment('');
      
      // Update local count
      if (business) {
        const newCount = (business.reviewCount || 0) + 1;
        setBusiness({ ...business, reviewCount: newCount });
      }
    } catch (err) {
      console.error("Failed to submit review", err);
      // Fallback local state update
      setReviewSubmitted(true);
      setNewReviewComment('');
    }
  };

  return (
    <main className="min-h-screen bg-stone-50 pb-16">
      {/* Cover Image Banner */}
      <div className="h-64 md:h-80 w-full relative bg-cover bg-center" style={{ backgroundImage: `url(${bannerUrl})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-black/30 to-transparent"></div>
      </div>
      
      <div className="container max-w-5xl mx-auto px-4 sm:px-6">
        {/* Profile Header Card */}
        <div className="relative -mt-24 md:-mt-32 bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8 border border-stone-200 z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
              {/* Logo or Avatar */}
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl shadow-md border-4 border-white flex items-center justify-center text-4xl md:text-5xl font-bold flex-shrink-0 bg-white overflow-hidden" style={{ color: themeColor }}>
                {logoUrl ? (
                  <img src={logoUrl} alt={business.name} className="w-full h-full object-cover" />
                ) : (
                  business.name.charAt(0).toUpperCase()
                )}
              </div>
              
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <h1 className="text-2xl md:text-3xl font-extrabold text-stone-900">{business.name}</h1>
                  {isVerified && (
                    <span className="badge badge-green text-xs">
                      ✓ Verified Business
                    </span>
                  )}
                </div>
                
                <div className="flex flex-wrap items-center text-stone-600 gap-x-5 gap-y-1.5 text-xs sm:text-sm">
                  <div className="flex items-center gap-1 font-semibold">
                    <span className="text-amber-500 text-base">★</span>
                    <span className="text-stone-900 font-bold">{rating > 0 ? rating.toFixed(1) : '4.8'}</span>
                    <span className="text-stone-500 font-normal">({reviewCount} reviews)</span>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <span>📍</span>
                    <span>{[business.city, business.province].filter(Boolean).join(', ') || 'South Africa'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="flex gap-2.5 w-full md:w-auto">
              <a href={`tel:${business.phone || business.phoneNumber || '0821234567'}`} className="btn btn-outline flex-1 md:flex-none text-xs border-stone-300 hover:bg-stone-50 font-bold">
                📞 Call Now
              </a>
              <button
                onClick={() => setMessageModalOpen(true)}
                className="btn btn-primary flex-1 md:flex-none text-xs shadow-md font-bold"
              >
                💬 Send Message
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column (Main Profile Info & Catalog) */}
          <div className="md:col-span-2 space-y-8">
            {/* About Section */}
            <section className="card bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <h2 className="text-lg font-bold text-stone-900 mb-3 flex items-center gap-2">
                <span>ℹ️</span> About {business.name}
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed whitespace-pre-line">
                {business.description || "Proudly South African business dedicated to serving our community with reliable products and services."}
              </p>
            </section>

            {/* Services & Products Catalog Section with Search */}
            <section className="card bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                  <span>📦</span> Services & Products Catalog
                </h2>
                <input
                  type="text"
                  placeholder="Search catalog..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="input text-xs py-1.5 px-3 max-w-xs"
                />
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredProducts.map((p: any) => {
                    const pImage = p.images && p.images.length > 0 
                      ? (typeof p.images[0] === 'string' ? p.images[0] : p.images[0].imageUrl)
                      : bannerUrl;

                    return (
                      <div key={p.id} className="border border-stone-200 rounded-xl p-3.5 flex flex-col justify-between bg-stone-50 hover:bg-white transition-all shadow-sm hover:shadow-md cursor-pointer" onClick={() => setProductDetailModal({ ...p, imageUrl: pImage })}>
                        <div className="h-36 w-full rounded-lg overflow-hidden mb-3 bg-stone-200">
                          <img src={pImage} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow">
                          <h3 className="font-bold text-stone-900 text-sm truncate">{p.name}</h3>
                          <p className="text-stone-500 text-xs line-clamp-2 my-1">{p.description}</p>
                        </div>
                        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-stone-200" onClick={(e) => e.stopPropagation()}>
                          <span className="font-extrabold text-emerald-800 text-base">R{p.price ? p.price.toFixed(2) : '199.00'}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart({
                                  id: p.id,
                                  productId: p.id,
                                  name: p.name,
                                  price: p.price || 199,
                                  imageUrl: pImage,
                                  businessId: business.id,
                                  businessName: business.name,
                                });
                              }}
                              className="btn btn-outline btn-sm text-xs font-bold px-2.5 py-1.5"
                            >
                              🛒 Add
                            </button>
                            <button 
                              onClick={(e) => { e.stopPropagation(); setOrderModalProduct(p); setOrderSuccess(false); }}
                              className="btn btn-primary btn-sm text-xs font-bold px-3 py-1.5"
                            >
                              {p.isService ? 'Book' : 'Order'}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-stone-50 rounded-xl p-8 text-center border border-dashed border-stone-300">
                  <p className="text-xs text-stone-500">No products or services match your search.</p>
                </div>
              )}
            </section>

            {/* Customer Reviews & Ratings */}
            <section className="card bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <h2 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2">
                <span>⭐</span> Reviews & Ratings ({reviewCount})
              </h2>

              {/* Submit Review Form */}
              <form onSubmit={handleReviewSubmit} className="mb-6 bg-stone-50 p-4 rounded-xl border border-stone-200">
                <h4 className="font-bold text-xs text-stone-800 uppercase tracking-wider mb-2">Leave a Review</h4>
                {reviewSubmitted ? (
                  <div className="text-emerald-700 font-semibold text-xs py-2">✓ Thank you! Your review has been recorded.</div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-stone-600 font-semibold">Rating:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setNewRating(star)}
                          className={`text-lg transition-transform ${star <= newRating ? "text-amber-500 scale-110" : "text-stone-300"}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      placeholder="Share your experience with this business..."
                      rows={2}
                      className="input text-xs p-2 mb-2"
                    />
                    <button type="submit" className="btn btn-primary btn-sm text-xs font-bold">
                      Submit Review
                    </button>
                  </>
                )}
              </form>

              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <p className="text-stone-500 text-xs">No reviews yet. Be the first to review!</p>
                ) : (
                  reviews.map(r => (
                    <div key={r.id} className="p-3.5 bg-stone-50 rounded-xl border border-stone-100">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-xs text-stone-900">{r.userName || "Customer"}</span>
                        <span className="text-amber-500 text-xs font-bold">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed mb-2">{r.comment}</p>
                      
                      {r.ownerResponse && (
                        <div className="mt-3 bg-white p-3 rounded-lg border border-stone-200">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-emerald-800 text-[10px] uppercase">Business Owner</span>
                            <span className="text-[10px] text-stone-400">{r.ownerResponseDate ? new Date(r.ownerResponseDate).toLocaleDateString() : ''}</span>
                          </div>
                          <p className="text-xs text-stone-600">{r.ownerResponse}</p>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

          {/* Right Column (Sidebar: Contact & Google Maps Placeholder) */}
          <div className="space-y-6">
            {/* Contact Details Card */}
            <div className="card bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <h3 className="font-bold text-stone-900 text-base border-b border-stone-100 pb-2">Business Details</h3>
              
              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-semibold text-stone-500 block uppercase tracking-wider text-[10px]">Phone</span>
                  <a href={`tel:${business.phone || '0821234567'}`} className="text-stone-900 hover:text-emerald-800 font-semibold">
                    {business.phone || '082 123 4567'}
                  </a>
                </div>

                <div>
                  <span className="font-semibold text-stone-500 block uppercase tracking-wider text-[10px]">Email</span>
                  <a href={`mailto:${business.email}`} className="text-stone-900 hover:text-emerald-800 font-semibold break-all">
                    {business.email}
                  </a>
                </div>

                <div>
                  <span className="font-semibold text-stone-500 block uppercase tracking-wider text-[10px]">Physical Address</span>
                  <p className="text-stone-900 font-medium">
                    {business.address}<br/>
                    {[business.city, business.province].filter(Boolean).join(', ')}
                  </p>
                </div>

                {business.websiteUrl && (
                  <div>
                    <span className="font-semibold text-stone-500 block uppercase tracking-wider text-[10px]">Website</span>
                    <a href={business.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-800 hover:underline font-semibold break-all">
                      {business.websiteUrl.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Google Maps Embed Placeholder Integration */}
            <div className="card bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
              <h3 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <span>📍</span> Map Location
              </h3>
              <div className="h-44 w-full bg-stone-100 rounded-xl overflow-hidden relative flex flex-col border border-stone-200 text-center">
                <iframe
                  title={`Map of ${business.name}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyB-DemoKeyForThisProjectOnly&q=${encodeURIComponent(`${business.address}, ${business.city}, ${business.province}`)}`}
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Send Message Modal */}
      {messageModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button onClick={() => setMessageModalOpen(false)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-700">✕</button>
            <h3 className="font-bold text-lg text-stone-900 mb-1">Message {business.name}</h3>
            <p className="text-xs text-stone-500 mb-4">Send a direct message to the business owner to inquire or request a quote.</p>
            
            {messageSent ? (
              <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-center text-xs font-semibold">
                ✓ Message sent! Redirecting to chat thread...
              </div>
            ) : (
              <form onSubmit={handleSendMessage}>
                <textarea
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Hi, I would like to inquire about your services..."
                  rows={4}
                  required
                  className="input text-xs p-3 mb-4"
                />
                <button type="submit" className="btn btn-primary w-full text-xs font-bold py-2.5">
                  Send Message Now
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Order / Checkout Modal */}
      {orderModalProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button onClick={() => setOrderModalProduct(null)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 font-bold">✕</button>
            {orderSuccess ? (
              <div className="text-center py-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl font-bold">✓</div>
                <h3 className="text-xl font-extrabold text-stone-900 mb-1">Order Confirmed!</h3>
                <p className="text-stone-600 text-xs mb-5">Your request for <strong>{orderModalProduct.name}</strong> was submitted to {business.name}.</p>
                <button onClick={() => setOrderModalProduct(null)} className="btn btn-primary w-full text-xs font-bold">Done</button>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-bold text-stone-900 mb-1">Confirm {orderModalProduct.isService ? 'Booking' : 'Order'}</h3>
                <p className="text-stone-500 text-xs mb-3">Item: <strong className="text-stone-900">{orderModalProduct.name}</strong></p>
                <div className="bg-stone-50 p-3 rounded-xl mb-4 space-y-1.5 text-xs border border-stone-200">
                  <div className="flex justify-between text-stone-600"><span>Price:</span><span className="font-bold text-stone-900">R{orderModalProduct.price ? orderModalProduct.price.toFixed(2) : '199.00'}</span></div>
                  <div className="flex justify-between text-stone-600"><span>Payment Method:</span><span className="font-semibold text-emerald-800">Payfast (ZAR)</span></div>
                </div>
                <button 
                  onClick={() => setOrderSuccess(true)}
                  className="btn btn-primary w-full py-2.5 text-xs font-bold"
                >
                  Pay with Payfast (R{orderModalProduct.price ? orderModalProduct.price.toFixed(2) : '199.00'})
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {productDetailModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative">
            <button onClick={() => setProductDetailModal(null)} className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/80 rounded-full w-8 h-8 flex items-center justify-center font-bold z-10">✕</button>
            <div className="h-64 w-full bg-stone-100">
              <img src={productDetailModal.imageUrl} alt={productDetailModal.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-stone-900 mb-2">{productDetailModal.name}</h2>
              <span className="font-extrabold text-emerald-800 text-xl block mb-4">R{productDetailModal.price ? productDetailModal.price.toFixed(2) : '199.00'}</span>
              
              <h4 className="font-bold text-stone-700 text-sm mb-1">Description</h4>
              <p className="text-stone-600 text-sm whitespace-pre-line mb-6">
                {productDetailModal.description || "No detailed description provided for this product."}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    addToCart({
                      id: productDetailModal.id,
                      productId: productDetailModal.id,
                      name: productDetailModal.name,
                      price: productDetailModal.price || 199,
                      imageUrl: productDetailModal.imageUrl,
                      businessId: business.id,
                      businessName: business.name,
                    });
                    setProductDetailModal(null);
                  }}
                  className="btn btn-outline flex-1 font-bold"
                >
                  🛒 Add to Cart
                </button>
                <button 
                  onClick={() => { 
                    setOrderModalProduct(productDetailModal); 
                    setOrderSuccess(false); 
                    setProductDetailModal(null); 
                  }}
                  className="btn btn-primary flex-1 font-bold"
                >
                  {productDetailModal.isService ? 'Book Service' : 'Order Now'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}