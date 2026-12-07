'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductGrid } from '@/components/catalog/ProductGrid';
import { CategoryFilter } from '@/components/catalog/CategoryFilter';
import { ProductSkeleton } from '@/components/catalog/ProductSkeleton';
import { PRODUCTS } from '@/lib/data/products';
import { CATEGORIES, getCategoryByKey } from '@/lib/data/categories';
import { useProductFilter, SORT_OPTIONS, getPriceRange } from '@/lib/hooks/useProductFilter';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categoryKey } = await params;
  const category = getCategoryByKey(categoryKey as any);

  if (!category) notFound();

  const categoryProducts = PRODUCTS.filter(p => p.category === categoryKey);

  if (categoryProducts.length === 0 && categoryKey !== 'custom') {
    // Still show page but with empty state
  }

  return (
    <CategoryPageClient
      category={category}
      categoryKey={categoryKey}
      initialProducts={categoryProducts}
    />
  );
}

function CategoryPageClient({ category, categoryKey, initialProducts }: {
  category: { key: string; label: string; description: string; icon: string };
  categoryKey: string;
  initialProducts: any[];
}) {
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const {
    filteredProducts,
    filters,
    setCategory,
    setSearchQuery,
    setSortBy,
    setPriceRange,
    setInStockOnly,
    clearFilters,
    activeFilterCount,
    addTag,
    removeTag,
  } = useProductFilter(initialProducts);

  const priceRange = initialProducts.length > 0
    ? [Math.min(...initialProducts.map(p => p.price.amount)), Math.max(...initialProducts.map(p => p.price.amount))]
    : [0, 0];

  const USD_TO_NGN = 1550;
  const convertPrice = (amount: number, fromCurrency: 'NGN' | 'USD') => {
    if (currency === 'USD' && fromCurrency === 'NGN') return Math.round(amount / USD_TO_NGN);
    if (currency === 'NGN' && fromCurrency === 'USD') return amount * USD_TO_NGN;
    return amount;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-20 md:pt-24">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-cream-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-sm text-charcoal-500 mb-6" aria-label="Breadcrumb">
              <a href="/" className="hover:text-gold-600 transition-colors">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/catalog" className="hover:text-gold-600 transition-colors">Catalog</a>
              <span aria-hidden="true">/</span>
              <span className="text-charcoal-900 font-medium" aria-current="page">{category.label}</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-gold-100 text-gold-700 text-sm font-medium mb-4 tracking-wide uppercase">
                  {category.icon} {category.label}
                </span>
                <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-charcoal-900 mb-2">
                  {category.label}
                </h1>
                <p className="text-charcoal-500 max-w-xl">{category.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {/* Currency Toggle */}
                <div className="flex items-center gap-2 bg-white rounded-xl border border-gold-200 px-4 py-2 shadow-sm">
                  <span className="text-sm font-medium text-charcoal-600 hidden sm:inline">Currency:</span>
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

                {/* View Mode Toggle */}
                <div className="flex bg-white rounded-xl border border-gold-200 p-1 shadow-sm">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'grid' ? 'bg-gold-500 text-white' : 'text-charcoal-500 hover:bg-cream-100'
                    }`}
                    aria-label="Grid view"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'list' ? 'bg-gold-500 text-white' : 'text-charcoal-500 hover:bg-cream-100'
                    }`}
                    aria-label="List view"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                </div>

                {/* Mobile Filters Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`md:hidden px-4 py-2 bg-white border border-gold-200 rounded-xl font-medium transition-colors flex items-center gap-2 ${
                    activeFilterCount > 0 ? 'bg-gold-50 border-gold-300 text-gold-700' : 'text-charcoal-600 hover:bg-cream-100'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="px-2 py-0.5 bg-gold-500 text-white text-xs rounded-full">{activeFilterCount}</span>
                  )}
                </button>
              </div>
            </div>

            {/* Search & Sort */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <Input
                  type="search"
                  placeholder={`Search ${category.label.toLowerCase()}...`}
                  value={filters.searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 bg-white border border-gold-200 rounded-xl focus:border-gold-500 focus:ring-2 focus:ring-gold-200 w-full"
                  aria-label={`Search ${category.label}`}
                />
              </div>
              <div className="flex items-center gap-3 md:ml-auto">
                <label htmlFor="sort" className="text-sm font-medium text-charcoal-600 hidden sm:inline">Sort by:</label>
                <select
                  id="sort"
                  value={filters.sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof filters.sortBy)}
                  className="px-4 py-3 bg-white border border-gold-200 rounded-xl focus:border-gold-500 focus:ring-2 focus:ring-gold-200 text-sm font-medium text-charcoal-900 appearance-none bg-no-repeat bg-right pr-10"
                  style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2378716C\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundSize: '1rem' }}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category Filter (show all categories but highlight current) */}
            <CategoryFilter
              categories={CATEGORIES}
              activeCategory={categoryKey as any}
              onCategoryChange={(cat) => window.location.href = cat === 'all' ? '/catalog' : `/catalog/${cat}`}
              productCount={filteredProducts.length}
            />
          </div>
        </section>

        {/* Product Grid Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            {/* Sidebar Filters (Desktop) */}
            <div className="hidden lg:block fixed lg:static top-24 left-0 w-64 h-auto">
              <div className="sticky top-28 space-y-6 p-4 bg-cream-50 rounded-2xl border border-cream-200 max-h-[calc(100vh-8rem)] overflow-y-auto">
                {/* Price Range */}
                <div>
                  <h3 className="font-display text-lg font-medium text-charcoal-900 mb-4">Price Range</h3>
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="min-price" className="block text-sm text-charcoal-600 mb-1">Min Price</label>
                      <Input
                        id="min-price"
                        type="number"
                        placeholder={`Min (${currency === 'NGN' ? '₦' : '$'}${priceRange[0].toLocaleString()})`}
                        value={filters.priceRange?.[0] ?? ''}
                        onChange={(e) => {
                          const val = e.target.value ? parseInt(e.target.value) : null;
                          setPriceRange(val !== null && filters.priceRange ? [val, filters.priceRange[1]] : null);
                        }}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="max-price" className="block text-sm text-charcoal-600 mb-1">Max Price</label>
                      <Input
                        id="max-price"
                        type="number"
                        placeholder={`Max (${currency === 'NGN' ? '₦' : '$'}${priceRange[1].toLocaleString()})`}
                        value={filters.priceRange?.[1] ?? ''}
                        onChange={(e) => {
                          const val = e.target.value ? parseInt(e.target.value) : null;
                          setPriceRange(val !== null && filters.priceRange ? [filters.priceRange[0], val] : null);
                        }}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* In Stock Only */}
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.inStockOnly}
                      onChange={(e) => setInStockOnly(e.target.checked)}
                      className="w-4 h-4 rounded border-gold-300 text-gold-600 focus:ring-gold-500"
                    />
                    <span className="text-sm font-medium text-charcoal-900">In Stock Only</span>
                  </label>
                </div>

                {/* Tags Filter */}
                <div>
                  <h3 className="font-display text-lg font-medium text-charcoal-900 mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {['bridal', 'pearl', 'handmade', 'feathers', 'crystals', 'silk', 'custom', 'vintage'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => filters.tags.includes(tag) ? removeTag(tag) : addTag(tag)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                          filters.tags.includes(tag)
                            ? 'bg-gold-500 text-white'
                            : 'bg-white border border-gold-200 text-charcoal-600 hover:border-gold-400 hover:bg-cream-50'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {activeFilterCount > 0 && (
                  <Button variant="outline" onClick={clearFilters} className="w-full">Clear All Filters</Button>
                )}
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:ml-72">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-charcoal-600">
                  Showing <span className="font-medium text-charcoal-900">{filteredProducts.length}</span> of{' '}
                  <span className="font-medium text-charcoal-900">{initialProducts.length}</span> products
                </p>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-16">
                  <svg className="w-16 h-16 mx-auto text-charcoal-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="font-display text-xl font-medium text-charcoal-900 mb-2">No products found</h3>
                  <p className="text-charcoal-500 mb-6">Try adjusting your filters or search terms.</p>
                  <Button variant="outline" onClick={clearFilters}>Clear Filters</Button>
                </div>
              ) : (
                <>
                  {viewMode === 'grid' ? (
                    <ProductGrid products={filteredProducts} currency={currency} />
                  ) : (
                    <div className="space-y-4" role="list" aria-label="Products list">
                      {filteredProducts.map((product) => (
                        <article key={product.id} className="flex gap-4 p-4 bg-white border border-cream-200 rounded-2xl hover:border-gold-300 hover:shadow-gold transition-all duration-300" role="listitem">
                          <div className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-cream-50">
                            {product.images[0] && (
                              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                            )}
                          </div>
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h3 className="font-display text-lg font-medium text-charcoal-900 mb-1">{product.name}</h3>
                              <p className="text-sm text-charcoal-500 line-clamp-2">{product.description}</p>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {product.tags.slice(0, 3).map((tag) => (
                                  <span key={tag} className="px-2 py-0.5 bg-cream-100 text-charcoal-600 text-xs rounded-full">{tag}</span>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-cream-200">
                              <span className="font-display text-xl font-medium text-charcoal-900">
                                {currency === 'NGN' ? '₦' : '$'}{convertPrice(product.price.amount, product.price.currency).toLocaleString()}
                              </span>
                              <a href={`/product/${product.slug}`} className="px-4 py-2 bg-gold-500 text-white font-medium rounded-lg hover:bg-gold-600 transition-colors text-sm">
                                View Details
                              </a>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}

                  {/* Pagination */}
                  {filteredProducts.length > 12 && (
                    <div className="mt-12 flex items-center justify-center gap-2">
                      <Button variant="outline" size="sm" disabled>Previous</Button>
                      <Button variant="primary" size="sm">1</Button>
                      <Button variant="outline" size="sm">2</Button>
                      <Button variant="outline" size="sm">3</Button>
                      <span className="text-charcoal-400">...</span>
                      <Button variant="outline" size="sm">5</Button>
                      <Button variant="outline" size="sm">Next</Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}