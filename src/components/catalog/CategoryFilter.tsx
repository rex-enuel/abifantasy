'use client';

import { Category, CategoryKey } from '@/types';
import { getCategoryLabel } from '@/lib/data/categories';

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: CategoryKey | 'all';
  onCategoryChange: (category: CategoryKey | 'all') => void;
  productCount: number;
}

/**
 * Category filter tabs/pills for product catalog
 * Shows all categories with active state highlighting
 */
export function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
  productCount,
}: CategoryFilterProps) {
  return (
    <nav aria-label="Product categories" className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-medium text-charcoal-900">
          Categories
        </h3>
        <span className="text-sm text-charcoal-500">
          {productCount} product{productCount !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 md:gap-3" role="tablist">
        {/* All products tab */}
        <button
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => onCategoryChange('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 whitespace-nowrap ${
            activeCategory === 'all'
              ? 'bg-gold-500 text-white shadow-gold'
              : 'bg-white text-charcoal-600 border border-gold-200 hover:border-gold-400 hover:text-gold-600'
          }`}
        >
          All Products
        </button>

        {/* Category tabs */}
        {categories.map((category) => (
          <button
            key={category.key}
            role="tab"
            aria-selected={activeCategory === category.key}
            onClick={() => onCategoryChange(category.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 whitespace-nowrap ${
              activeCategory === category.key
                ? 'bg-gold-500 text-white shadow-gold'
                : 'bg-white text-charcoal-600 border border-gold-200 hover:border-gold-400 hover:text-gold-600'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true">{category.icon}</span>
              {category.label}
            </span>
          </button>
        ))}
      </div>

      {/* Active category indicator (mobile) */}
      {activeCategory !== 'all' && (
        <div className="mt-4 flex items-center gap-2 text-sm text-charcoal-500">
          <span>Showing:</span>
          <span className="font-medium text-gold-600 capitalize">{getCategoryLabel(activeCategory)}</span>
          <button
            onClick={() => onCategoryChange('all')}
            className="text-gold-500 hover:text-gold-700 font-medium underline"
          >
            Clear filter
          </button>
        </div>
      )}
    </nav>
  );
}