'use client';

import { Product } from '@/types';
import { ProductCard } from '@/components/catalog/ProductCard';
import { PRODUCTS } from '@/lib/data/products';

interface RelatedProductsProps {
  currentProduct: Product;
  currency?: 'NGN' | 'USD';
}

export function RelatedProducts({ currentProduct, currency = 'NGN' }: RelatedProductsProps) {
  // Get related products: same category, excluding current, prioritize featured
  const related = PRODUCTS
    .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
    .sort((a, b) => {
      // Featured first
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      // Then by shared tags
      const aShared = a.tags.filter(t => currentProduct.tags.includes(t)).length;
      const bShared = b.tags.filter(t => currentProduct.tags.includes(t)).length;
      return bShared - aShared;
    })
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-charcoal-900 mb-4">
            You May Also Like
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto">
            Complete your look with these matching pieces from our {currentProduct.category.replace('-', ' ')} collection.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((product) => (
            <ProductCard key={product.id} product={product} currency={currency} variant="featured" />
          ))}
        </div>

        {related.length === 4 && (
          <div className="text-center mt-10">
            <a
              href={`/catalog/${currentProduct.category}`}
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gold-500 text-gold-600 font-medium rounded-lg hover:bg-gold-50 transition-colors"
            >
              View All {currentProduct.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}