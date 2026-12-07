'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductGrid } from '@/components/catalog/ProductGrid';
import { CategoryFilter } from '@/components/catalog/CategoryFilter';
import { getFeaturedProducts, getFeaturedCategories } from '@/lib/data/products';
import { CATEGORIES } from '@/lib/data/categories';
import { formatPrice } from '@/lib/data/products';
import { NavTrigger } from '@/components/navigation/NavTrigger';

/**
 * Home page - Hero + featured categories + featured products + brand story
 */

export default function HomePage() {
  const featuredProducts = getFeaturedProducts(8);
  const featuredCategories = getFeaturedCategories();
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');

  // Currency conversion rate (approximate)
  const USD_TO_NGN = 1550;

  const convertPrice = (amount: number, fromCurrency: 'NGN' | 'USD') => {
    if (currency === 'USD' && fromCurrency === 'NGN') {
      return Math.round(amount / USD_TO_NGN);
    }
    if (currency === 'NGN' && fromCurrency === 'USD') {
      return amount * USD_TO_NGN;
    }
    return amount;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cream-50 via-white to-blush-50" />
          <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] opacity-5" />

          <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20 text-center">
            <div className="max-w-3xl mx-auto">
              <span className="inline-block px-4 py-1.5 rounded-full bg-gold-100 text-gold-700 text-sm font-medium mb-6 tracking-wide uppercase">
                Handcrafted in Lagos
              </span>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium text-charcoal-900 leading-tight tracking-tight mb-6">
                Ethereal Bridal
                <br />
                <span className="text-gold-500">Accessories</span>
              </h1>
              <p className="text-lg md:text-xl text-charcoal-600 leading-relaxed mb-10 max-w-2xl mx-auto">
                Handcrafted fascinators, boater hats, bridal fans & bespoke millinery
                for the modern bride. Each piece tells a story of tradition and elegance.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/catalog"
                  className="px-8 py-3.5 bg-gold-500 text-white font-medium rounded-lg hover:bg-gold-600 transition-colors shadow-gold"
                >
                  Shop Collection
                </Link>
                <Link
                  href="/custom"
                  className="px-8 py-3.5 border-2 border-gold-500 text-gold-600 font-medium rounded-lg hover:bg-gold-50 transition-colors"
                >
                  Custom Order
                </Link>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <svg className="w-6 h-6 text-charcoal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V4" />
            </svg>
          </motion.div>
        </section>

        {/* Currency Toggle */}
        <div className="px-4 md:px-6 lg:px-8 pb-8 flex justify-center">
          <div className="flex items-center gap-2 bg-white rounded-xl border border-gold-200 px-4 py-2 shadow-sm">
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

        {/* Featured Categories */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-medium text-charcoal-900 mb-4">
                Shop by Category
              </h2>
              <p className="text-charcoal-500 max-w-2xl mx-auto">
                Discover our curated collections of bridal accessories, each crafted with meticulous attention to detail.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {featuredCategories.map((category, index) => (
                <Link
                  key={category.key}
                  href={`/catalog/${category.key}`}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-cream-50 border border-gold-100 hover:border-gold-300 hover:shadow-gold transition-all duration-300"
                  style={{ '--stagger-delay': `${index * 100}ms` } as React.CSSProperties}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-gold-50/50 to-gold-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-5xl md:text-6xl mb-4 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                      {category.icon}
                    </span>
                    <h3 className="font-display text-xl md:text-2xl font-medium text-charcoal-900 mb-2">
                      {category.label}
                    </h3>
                    <p className="text-sm text-charcoal-500 mb-4 line-clamp-2">{category.description}</p>
                    <span className="inline-flex items-center gap-1 text-gold-600 font-medium text-sm group-hover:gap-2 transition-gap">
                      Explore
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 md:py-24 bg-cream-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-charcoal-900 mb-2">
                  Featured Pieces
                </h2>
                <p className="text-charcoal-500">Our most loved bridal accessories, handpicked for you.</p>
              </div>
              <Link
                href="/catalog"
                className="mt-4 md:mt-0 inline-flex items-center gap-1 text-gold-600 font-medium hover:text-gold-700 transition-colors"
              >
                View All Products
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <ProductGrid products={featuredProducts} />
          </div>
        </section>

        {/* Brand Story */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-100">
                <div className="absolute inset-0 flex items-center justify-center text-charcoal-300">
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-blush-100 text-blush-700 text-sm font-medium mb-4 tracking-wide uppercase">
                  Our Story
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-charcoal-900 mb-6 leading-tight">
                  Crafted with Heritage,<br />Designed for You
                </h2>
                <div className="space-y-4 text-charcoal-600 leading-relaxed">
                  <p>
                    ABI-FANTASY was born from a passion for preserving the art of millinery while creating pieces that speak to the modern bride.
                    Founded in Lagos, our atelier brings together traditional craftsmanship and contemporary design.
                  </p>
                  <p>
                    Each fascinator, boater hat, and bridal fan is handcrafted by skilled artisans who have honed their craft over generations.
                    We source the finest materials — from freshwater pearls to ethically sourced feathers — ensuring every piece is as unique as the bride who wears it.
                  </p>
                  <p>
                    Whether you're walking down the aisle, attending a garden ceremony, or celebrating in style,
                    our accessories are designed to make you feel extraordinary.
                  </p>
                </div>
                <Link
                  href="/about"
                  className="mt-6 inline-flex items-center gap-2 text-gold-600 font-medium hover:text-gold-700 transition-colors"
                >
                  Read Our Story
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof / Instagram */}
        <section className="py-16 md:py-24 bg-charcoal-900">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-medium text-white mb-4">
                Real Brides, Real Stories
              </h2>
              <p className="text-charcoal-300 max-w-2xl mx-auto">
                See how our brides style their ABI-FANTASY pieces on their special day.
              </p>
            </div>

            {/* Instagram Feed Placeholder */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-square bg-charcoal-800 rounded-xl overflow-hidden relative group">
                  <div className="absolute inset-0 flex items-center justify-center text-charcoal-600">
                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <a
                href="https://instagram.com/abifantasy_"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gold-500 text-gold-400 font-medium rounded-lg hover:bg-gold-500/10 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.227-1.664-4.771-4.919-4.919-1.266-.057-1.645-.069-4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                Follow @abifantasy_
              </a>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16 md:py-24 bg-gold-500">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-medium text-white mb-4">
              Join Our Bridal Circle
            </h2>
            <p className="text-gold-100 mb-8 max-w-xl mx-auto">
              Get exclusive access to new collections, bridal inspiration, and special offers.
            </p>
            <form className="max-w-md mx-auto flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white text-charcoal-900 placeholder-charcoal-400 focus:outline-none focus:ring-2 focus:ring-gold-300"
                required
                aria-label="Email address"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-charcoal-900 text-white font-medium rounded-lg hover:bg-charcoal-800 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-4 text-gold-200 text-sm">No spam, unsubscribe anytime.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// Import motion for animation
import { motion } from 'framer-motion';