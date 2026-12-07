'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { formatPrice } from '@/lib/data/products';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
  currency?: 'NGN' | 'USD';
  variant?: 'default' | 'featured';
  priority?: boolean;
}

const USD_TO_NGN = 1550;

function convertPrice(amount: number, fromCurrency: 'NGN' | 'USD', toCurrency: 'NGN' | 'USD') {
  if (toCurrency === 'USD' && fromCurrency === 'NGN') {
    return Math.round(amount / USD_TO_NGN);
  }
  if (toCurrency === 'NGN' && fromCurrency === 'USD') {
    return amount * USD_TO_NGN;
  }
  return amount;
}

export function ProductCard({ product, currency = 'NGN', variant = 'default', priority = false }: ProductCardProps) {
  const displayPrice = convertPrice(product.price.amount, product.price.currency, currency);
  const displayCurrency = currency;

  return (
    <article className="group relative bg-white rounded-2xl overflow-hidden border border-cream-200 hover:border-gold-300 hover:shadow-gold transition-all duration-300 flex flex-col">
      {/* Product Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[4/5] overflow-hidden bg-cream-50"
        aria-label={`View ${product.name}`}
      >
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between">
          {product.featured && (
            <span className="px-2 py-1 bg-gold-500 text-white text-xs font-medium rounded-full">
              Featured
            </span>
          )}
          {product.inventory === 'made-to-order' && (
            <span className="px-2 py-1 bg-blush-100 text-blush-700 text-xs font-medium rounded-full">
              Made to Order
            </span>
          )}
          {product.inventory === 'sold-out' && (
            <span className="px-2 py-1 bg-charcoal-200 text-charcoal-600 text-xs font-medium rounded-full">
              Sold Out
            </span>
          )}
        </div>

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            href={`/product/${product.slug}`}
            className="px-4 py-2 bg-white text-charcoal-900 font-medium rounded-lg hover:bg-cream-100 transition-colors transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            Quick View
          </Link>
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link href={`/product/${product.slug}`} className="group">
            <h3 className="font-display text-lg font-medium text-charcoal-900 group-hover:text-gold-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          {product.customizable && (
            <span className="flex-shrink-0 px-2 py-0.5 bg-gold-50 text-gold-700 text-xs font-medium rounded-full">
              Customizable
            </span>
          )}
        </div>

        <p className="text-sm text-charcoal-500 line-clamp-2 mb-3 flex-1">{product.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3" aria-label="Product tags">
          {product.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-cream-100 text-charcoal-600 text-xs rounded-full">
              {tag}
            </span>
          ))}
          {product.tags.length > 3 && (
            <span className="px-2 py-0.5 bg-cream-100 text-charcoal-400 text-xs rounded-full">
              +{product.tags.length - 3}
            </span>
          )}
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-3 border-t border-cream-200">
          <span className="font-display text-xl font-medium text-charcoal-900">
            {displayCurrency === 'NGN' ? '₦' : '$'}{displayPrice.toLocaleString()}
          </span>
          <Link
            href={`/product/${product.slug}`}
            className="px-3 py-1.5 text-sm font-medium text-gold-600 bg-gold-50 rounded-lg hover:bg-gold-100 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}