'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductGallery } from '@/components/product/ProductGallery';
import { OrderForm } from '@/components/product/OrderForm';
import { RelatedProducts } from '@/components/product/RelatedProducts';
import { PRODUCTS, getProductBySlug, formatPrice } from '@/lib/data/products';
import { CATEGORIES, getCategoryByKey } from '@/lib/data/categories';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { notFound } from 'next/navigation';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return <ProductPageClient product={product} />;
}

function ProductPageClient({ product }: { product: typeof PRODUCTS[0] }) {
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');
  const [selectedImage, setSelectedImage] = useState(0);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderType, setOrderType] = useState<'ready' | 'custom'>('ready');
  const category = getCategoryByKey(product.category);

  const USD_TO_NGN = 1550;
  const convertPrice = (amount: number, fromCurrency: 'NGN' | 'USD') => {
    if (currency === 'USD' && fromCurrency === 'NGN') return Math.round(amount / USD_TO_NGN);
    if (currency === 'NGN' && fromCurrency === 'USD') return amount * USD_TO_NGN;
    return amount;
  };

  const displayPrice = convertPrice(product.price.amount, product.price.currency);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-20 md:pt-24">
        {/* Breadcrumb */}
        <nav className="px-4 md:px-6 lg:px-8 mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-charcoal-500 max-w-7xl mx-auto">
            <li><a href="/" className="hover:text-gold-600 transition-colors">Home</a></li>
            <li aria-hidden="true">/</li>
            <li><a href="/catalog" className="hover:text-gold-600 transition-colors">Catalog</a></li>
            <li aria-hidden="true">/</li>
            <li><a href={`/catalog/${product.category}`} className="hover:text-gold-600 transition-colors">{category?.label || product.category}</a></li>
            <li aria-hidden="true">/</li>
            <li className="text-charcoal-900 font-medium truncate max-w-[200px]" aria-current="page">{product.name}</li>
          </ol>
        </nav>

        {/* Product Detail */}
        <section className="py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
              {/* Product Gallery */}
              <div className="sticky top-28">
                <ProductGallery
                  images={product.images}
                  selectedIndex={selectedImage}
                  onSelectImage={setSelectedImage}
                  productName={product.name}
                />
              </div>

              {/* Product Info */}
              <div className="space-y-6">
                {/* Category & Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  {category && (
                    <a href={`/catalog/${category.key}`} className="px-3 py-1 bg-cream-100 text-charcoal-600 text-sm font-medium rounded-full hover:bg-gold-100 hover:text-gold-700 transition-colors">
                      {category.icon} {category.label}
                    </a>
                  )}
                  {product.featured && (
                    <span className="px-3 py-1 bg-gold-500 text-white text-sm font-medium rounded-full">Featured</span>
                  )}
                  {product.customizable && (
                    <span className="px-3 py-1 bg-blush-100 text-blush-700 text-sm font-medium rounded-full">Customizable</span>
                  )}
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                    product.inventory === 'in-stock' ? 'bg-green-100 text-green-700' :
                    product.inventory === 'made-to-order' ? 'bg-blush-100 text-blush-700' :
                    'bg-charcoal-100 text-charcoal-600'
                  }`}>
                    {product.inventory === 'in-stock' && 'In Stock'}
                    {product.inventory === 'made-to-order' && 'Made to Order'}
                    {product.inventory === 'sold-out' && 'Sold Out'}
                  </span>
                </div>

                {/* Title */}
                <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-charcoal-900 leading-tight">
                  {product.name}
                </h1>

                {/* Price */}
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-3xl md:text-4xl font-medium text-charcoal-900">
                    {currency === 'NGN' ? '₦' : '$'}{displayPrice.toLocaleString()}
                  </span>
                  <div className="flex items-center gap-2 bg-white border border-gold-200 rounded-xl px-4 py-2 shadow-sm">
                    <span className="text-sm font-medium text-charcoal-600">Currency:</span>
                    <button
                      onClick={() => setCurrency('NGN')}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        currency === 'NGN' ? 'bg-gold-500 text-white' : 'text-charcoal-500 hover:bg-cream-100'
                      }`}
                    >
                      NGN (₦)
                    </button>
                    <button
                      onClick={() => setCurrency('USD')}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        currency === 'USD' ? 'bg-gold-500 text-white' : 'text-charcoal-500 hover:bg-cream-100'
                      }`}
                    >
                      USD ($)
                    </button>
                  </div>
                </div>

                {/* Description */}
                <div className="prose prose-charcoal max-w-none">
                  <p className="text-charcoal-600 leading-relaxed text-lg">{product.description}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2" aria-label="Product tags">
                  {product.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-cream-100 text-charcoal-600 text-sm rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-cream-200">
                  <div className="flex items-center gap-3 p-3 bg-cream-50 rounded-xl">
                    <svg className="w-6 h-6 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <p className="font-medium text-charcoal-900">Handcrafted</p>
                      <p className="text-sm text-charcoal-500">Made by skilled artisans</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-cream-50 rounded-xl">
                    <svg className="w-6 h-6 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L3 12l5.714-2.143L13 3z" />
                    </svg>
                    <div>
                      <p className="font-medium text-charcoal-900">Premium Materials</p>
                      <p className="text-sm text-charcoal-500">Ethically sourced</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-cream-50 rounded-xl">
                    <svg className="w-6 h-6 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <div>
                      <p className="font-medium text-charcoal-900">{product.inventory === 'made-to-order' ? 'Made to Order' : 'Ready to Ship'}</p>
                      <p className="text-sm text-charcoal-500">
                        {product.inventory === 'made-to-order' ? 'Crafted within 2-3 weeks' : 'Ships within 1-2 business days'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-cream-50 rounded-xl">
                    <svg className="w-6 h-6 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <div>
                      <p className="font-medium text-charcoal-900">Free Returns</p>
                      <p className="text-sm text-charcoal-500">14-day return policy</p>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-cream-200">
                  {product.inventory !== 'sold-out' && (
                    <>
                      <Button
                        size="lg"
                        className="flex-1"
                        onClick={() => { setOrderType('ready'); setShowOrderModal(true); }}
                      >
                        {product.inventory === 'made-to-order' ? 'Order Custom Piece' : 'Add to Cart'}
                      </Button>
                      {product.customizable && (
                        <Button
                          size="lg"
                          variant="outline"
                          className="flex-1"
                          onClick={() => { setOrderType('custom'); setShowOrderModal(true); }}
                        >
                          Request Custom Design
                        </Button>
                      )}
                    </>
                  )}
                  {product.inventory === 'sold-out' && (
                    <Button size="lg" variant="outline" disabled className="flex-1">
                      Sold Out
                    </Button>
                  )}
                </div>

                {/* Share */}
                <div className="flex items-center gap-4 pt-4 border-t border-cream-200">
                  <span className="text-sm font-medium text-charcoal-600">Share:</span>
                  <div className="flex gap-2">
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" className="p-2 text-charcoal-400 hover:text-gold-600 transition-colors" aria-label="Share on Facebook">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    </a>
                    <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(product.name)}`} target="_blank" rel="noopener noreferrer" className="p-2 text-charcoal-400 hover:text-gold-600 transition-colors" aria-label="Share on Twitter">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
                    </a>
                    <a href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(window.location.href)}&description=${encodeURIComponent(product.name)}`} target="_blank" rel="noopener noreferrer" className="p-2 text-charcoal-400 hover:text-gold-600 transition-colors" aria-label="Share on Pinterest">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
                    </a>
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${product.name} - ${window.location.href}`)}`} target="_blank" rel="noopener noreferrer" className="p-2 text-charcoal-400 hover:text-gold-600 transition-colors" aria-label="Share on WhatsApp">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.95 11.95 0 0012 0C5.373 0 0 5.373 0 12c0 2.497.742 4.87 2.09 6.885L0 24l6.624-1.766c2.155.662 4.522 1.066 6.985 1.066 6.627 0 12-5.373 12-12 0-2.583-.68-5.042-1.886-7.123a11.88 11.88 0 00-3.5-3.5zM12 19.56c-1.71 0-3.363-.56-4.76-1.522l-2.392.634.65-2.42c-.987-1.13-1.557-2.655-1.557-4.318 0-4.143 3.358-7.5 7.5-7.5s7.5 3.357 7.5 7.5c0 1.726-.54 3.314-1.472 4.655.8.82 1.342 1.947 1.342 3.18 0 4.142-3.358 7.5-7.5 7.5z"/></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <RelatedProducts currentProduct={product} currency={currency} />
      </main>

      <Footer />

      {/* Order Modal */}
      <Modal
        isOpen={showOrderModal}
        onClose={() => setShowOrderModal(false)}
        title={orderType === 'ready' ? 'Place Your Order' : 'Request Custom Design'}
        size="lg"
      >
        <OrderForm
          product={product}
          mode={orderType}
          onSubmit={() => setShowOrderModal(false)}
          onClose={() => setShowOrderModal(false)}
        />
      </Modal>
    </div>
  );
}