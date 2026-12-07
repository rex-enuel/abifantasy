'use client';

import { DEFAULT_GRID_CONFIG } from '@/lib/utils/grid-algo';

interface ProductSkeletonProps {
  cardWidth?: number;
}

/**
 * Skeleton loader for product cards
 * Matches the structure of ProductCard for seamless loading transition
 */

export function ProductSkeleton({ cardWidth = DEFAULT_GRID_CONFIG.maxCardWidth }: ProductSkeletonProps) {
  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-sm border border-gold-100 animate-pulse">
      {/* Image skeleton */}
      <div
        className="aspect-[1/1.3] bg-gradient-to-br from-cream-100 via-cream-200 to-gold-100"
        style={{ width: '100%' }}
        aria-hidden="true"
      />

      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        {/* Category skeleton */}
        <div className="h-5 w-20 bg-cream-200 rounded-full" />

        {/* Name skeleton */}
        <div className="h-6 w-3/4 bg-cream-200 rounded" />
        <div className="h-6 w-1/2 bg-cream-200 rounded" />

        {/* Price skeleton */}
        <div className="flex items-center justify-between pt-3 border-t border-cream-200">
          <div className="h-7 w-20 bg-cream-200 rounded" />
          <div className="h-8 w-24 bg-cream-200 rounded-lg" />
        </div>
      </div>
    </article>
  );
}