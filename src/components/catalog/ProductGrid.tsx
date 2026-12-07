'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { ProductSkeleton } from './ProductSkeleton';
import { calculateGridColumns, getGridStyles, DEFAULT_GRID_CONFIG } from '@/lib/utils/grid-algo';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  skeletonCount?: number;
  className?: string;
  currency?: 'NGN' | 'USD';
}

/**
 * Responsive product grid - meritbeads-style small boxes
 * Uses CSS Grid with dynamic column calculation based on container width
 */

export function ProductGrid({
  products,
  loading = false,
  skeletonCount = 8,
  className = '',
  currency = 'NGN',
}: ProductGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(3);
  const [cardWidth, setCardWidth] = useState(DEFAULT_GRID_CONFIG.maxCardWidth);

  // Calculate columns on mount and resize
  const updateGrid = useCallback(() => {
    if (containerRef.current) {
      const width = containerRef.current.getBoundingClientRect().width;
      const { columns: newColumns, cardWidth: newCardWidth } = calculateGridColumns(width, DEFAULT_GRID_CONFIG);
      setColumns(newColumns);
      setCardWidth(newCardWidth);
    }
  }, []);

  useEffect(() => {
    updateGrid();
    window.addEventListener('resize', updateGrid);
    return () => window.removeEventListener('resize', updateGrid);
  }, [updateGrid]);

  // Show skeletons while loading
  if (loading) {
    return (
      <div ref={containerRef} className={`${className}`} style={getGridStyles(columns)}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductSkeleton key={`skeleton-${i}`} cardWidth={cardWidth} />
        ))}
      </div>
    );
  }

  // Empty state
  if (products.length === 0) {
    return (
      <div className="py-16 text-center" style={getGridStyles(columns)}>
        <div className="max-w-md mx-auto">
          <svg className="w-16 h-16 mx-auto text-charcoal-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <h3 className="font-display text-xl font-medium text-charcoal-900 mb-2">No products found</h3>
          <p className="text-charcoal-500">Try adjusting your filters or browse all products.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`${className}`}
      style={getGridStyles(columns)}
      role="list"
      aria-label="Products"
    >
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < 4} currency={currency} />
      ))}
    </div>
  );
}