import type { Product, CategoryKey } from '@/types';
import { CATEGORIES, getFeaturedCategories as getFeaturedCategoriesFromCategories } from './categories';

/**
 * Sample product data for ABI-FANTASY.
 * Replace with real product data when available.
 * Each product includes all fields needed for catalog, detail page, and ordering.
 */

export const PRODUCTS: Product[] = [
  // FASCINATORS
  {
    id: 'fas-001',
    slug: 'ivory-pearl-fascinator',
    name: 'Ivory Pearl Fascinator',
    category: 'fascinators',
    description:
      'A delicate ivory fascinator adorned with freshwater pearls and silk organza. Perfect for spring weddings and garden ceremonies. Each piece is handcrafted in our Lagos atelier.',
    images: [
      '/images/products/fas-001-hero.jpg',
      '/images/products/fas-001-detail.jpg',
      '/images/products/fas-001-lifestyle.jpg',
    ],
    price: { amount: 85000, currency: 'NGN' },
    customizable: true,
    tags: ['bridal', 'pearl', 'ivory', 'spring', 'handmade'],
    featured: true,
    inventory: 'in-stock',
    seo: {
      title: 'Ivory Pearl Fascinator | ABI-FANTASY',
      description: 'Handcrafted ivory bridal fascinator with freshwater pearls. Perfect for spring weddings.',
    },
  },
  {
    id: 'fas-002',
    slug: 'blush-feather-fascinator',
    name: 'Blush Feather Fascinator',
    category: 'fascinators',
    description:
      'Soft blush fascinator with ethically sourced coque feathers and crystal accents. A romantic choice for the modern bride seeking subtle glamour.',
    images: [
      '/images/products/fas-002-hero.jpg',
      '/images/products/fas-002-detail.jpg',
      '/images/products/fas-002-lifestyle.jpg',
    ],
    price: { amount: 95000, currency: 'NGN' },
    customizable: true,
    tags: ['bridal', 'feather', 'blush', 'crystal', 'romantic'],
    featured: true,
    inventory: 'in-stock',
    seo: {
      title: 'Blush Feather Fascinator | ABI-FANTASY',
      description: 'Romantic blush bridal fascinator with coque feathers and crystal accents.',
    },
  },
  {
    id: 'fas-003',
    slug: 'gold-leaf-fascinator',
    name: 'Gold Leaf Fascinator',
    category: 'fascinators',
    description:
      'Statement fascinator featuring hand-gilded metallic leaves on a silk base. For the bride who wants to make an unforgettable entrance.',
    images: [
      '/images/products/fas-003-hero.jpg',
      '/images/products/fas-003-detail.jpg',
      '/images/products/fas-003-lifestyle.jpg',
    ],
    price: { amount: 120000, currency: 'NGN' },
    customizable: false,
    tags: ['bridal', 'gold', 'statement', 'luxury', 'gilded'],
    featured: false,
    inventory: 'made-to-order',
    seo: {
      title: 'Gold Leaf Fascinator | ABI-FANTASY',
      description: 'Luxury gold leaf bridal fascinator, hand-gilded for a statement look.',
    },
  },

  // BOATER HATS
  {
    id: 'boh-001',
    slug: 'classic-ivory-boater',
    name: 'Classic Ivory Boater',
    category: 'boater-hats',
    description:
      'Timeless ivory straw boater with grosgrain ribbon band. Structured crown and flat brim for a polished silhouette. Versatile from ceremony to reception.',
    images: [
      '/images/products/boh-001-hero.jpg',
      '/images/products/boh-001-detail.jpg',
      '/images/products/boh-001-lifestyle.jpg',
    ],
    price: { amount: 65000, currency: 'NGN' },
    customizable: true,
    tags: ['bridal', 'straw', 'ivory', 'classic', 'versatile'],
    featured: true,
    inventory: 'in-stock',
    seo: {
      title: 'Classic Ivory Boater Hat | ABI-FANTASY',
      description: 'Timeless ivory straw boater hat with grosgrain ribbon. Perfect for wedding ceremonies.',
    },
  },
  {
    id: 'boh-002',
    slug: 'lace-trim-boater',
    name: 'Lace-Trim Boater',
    category: 'boater-hats',
    description:
      'Vintage-inspired boater with delicate Chantilly lace trim and satin ribbon. A romantic twist on a classic silhouette.',
    images: [
      '/images/products/boh-002-hero.jpg',
      '/images/products/boh-002-detail.jpg',
      '/images/products/boh-002-lifestyle.jpg',
    ],
    price: { amount: 78000, currency: 'NGN' },
    customizable: true,
    tags: ['bridal', 'lace', 'vintage', 'romantic', 'chantilly'],
    featured: false,
    inventory: 'in-stock',
    seo: {
      title: 'Lace-Trim Boater Hat | ABI-FANTASY',
      description: 'Vintage-inspired boater hat with Chantilly lace trim and satin ribbon.',
    },
  },

  // BRIDAL FANS
  {
    id: 'bdf-001',
    slug: 'ivory-lace-bridal-fan',
    name: 'Ivory Lace Bridal Fan',
    category: 'bridal-fans',
    description:
      'Hand-painted ivory silk fan with Chantilly lace overlay and mother-of-pearl guards. Functional art for your wedding day — keeps you cool and looks stunning in portraits.',
    images: [
      '/images/products/bdf-001-hero.jpg',
      '/images/products/bdf-001-detail.jpg',
      '/images/products/bdf-001-lifestyle.jpg',
    ],
    price: { amount: 45000, currency: 'NGN' },
    customizable: true,
    tags: ['bridal', 'lace', 'silk', 'mother-of-pearl', 'portrait'],
    featured: true,
    inventory: 'in-stock',
    seo: {
      title: 'Ivory Lace Bridal Fan | ABI-FANTASY',
      description: 'Hand-painted ivory silk bridal fan with Chantilly lace and mother-of-pearl guards.',
    },
  },
  {
    id: 'bdf-002',
    slug: 'blush-silk-bridal-fan',
    name: 'Blush Silk Bridal Fan',
    category: 'bridal-fans',
    description:
      'Soft blush silk fan with hand-embroidered floral motifs and rose gold guards. A keepsake piece you\'ll treasure long after the wedding.',
    images: [
      '/images/products/bdf-002-hero.jpg',
      '/images/products/bdf-002-detail.jpg',
      '/images/products/bdf-002-lifestyle.jpg',
    ],
    price: { amount: 52000, currency: 'NGN' },
    customizable: true,
    tags: ['bridal', 'silk', 'embroidered', 'blush', 'rose-gold', 'keepsake'],
    featured: true,
    inventory: 'in-stock',
    seo: {
      title: 'Blush Silk Bridal Fan | ABI-FANTASY',
      description: 'Blush silk bridal fan with hand-embroidered florals and rose gold guards.',
    },
  },

  // CUSTOM PIECES
  {
    id: 'cst-001',
    slug: 'bespoke-bridal-headpiece',
    name: 'Bespoke Bridal Headpiece',
    category: 'custom',
    description:
      'Completely custom-designed headpiece tailored to your dress, venue, and personal style. Includes 2 design consultations, 3 revisions, and final piece delivered in luxury packaging.',
    images: [
      '/images/products/cst-001-hero.jpg',
      '/images/products/cst-001-process.jpg',
    ],
    price: { amount: 150000, currency: 'NGN' },
    customizable: true,
    tags: ['bridal', 'bespoke', 'custom', 'consultation', 'luxury'],
    featured: false,
    inventory: 'made-to-order',
    seo: {
      title: 'Bespoke Bridal Headpiece | ABI-FANTASY',
      description: 'Custom-designed bridal headpiece with personal consultations. Made to order in our Lagos atelier.',
    },
  },
  {
    id: 'cst-002',
    slug: 'custom-bridal-fan-set',
    name: 'Custom Bridal Fan Set',
    category: 'custom',
    description:
      'Set of 2 coordinated fans — one for the bride, one for the maid of honor. Customized with your wedding colors, monogram, or motif. Presented in a keepsake box.',
    images: [
      '/images/products/cst-002-hero.jpg',
      '/images/products/cst-002-detail.jpg',
    ],
    price: { amount: 95000, currency: 'NGN' },
    customizable: true,
    tags: ['bridal', 'custom', 'set', 'monogram', 'keepsake', 'wedding-party'],
    featured: false,
    inventory: 'made-to-order',
    seo: {
      title: 'Custom Bridal Fan Set | ABI-FANTASY',
      description: 'Coordinated custom bridal fan set for bride and maid of honor. Personalized with your wedding details.',
    },
  },
];

/**
 * Get all products
 */
export function getAllProducts(): Product[] {
  return PRODUCTS;
}

/**
 * Get products by category
 */
export function getProductsByCategory(category: CategoryKey): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

/**
 * Get featured products for home page
 */
export function getFeaturedProducts(limit = 8): Product[] {
  return PRODUCTS.filter((p) => p.featured).slice(0, limit);
}

/**
 * Get product by slug
 */
export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

/**
 * Get product by ID
 */
export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

/**
 * Get related products (same category, excluding current)
 */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
}

/**
 * Get products by tag
 */
export function getProductsByTag(tag: string): Product[] {
  return PRODUCTS.filter((p) => p.tags.includes(tag));
}

/**
 * Search products by query (name, description, tags)
 */
export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.tags.some((t) => t.toLowerCase().includes(lowerQuery))
  );
}

/**
 * Get products in stock
 */
export function getInStockProducts(): Product[] {
  return PRODUCTS.filter((p) => p.inventory === 'in-stock');
}

/**
 * Get products made to order
 */
export function getMadeToOrderProducts(): Product[] {
  return PRODUCTS.filter((p) => p.inventory === 'made-to-order');
}

/**
 * Format price for display
 */
export function formatPrice(price: Product['price']): string {
  const { amount, currency } = price;
  const formatter = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return formatter.format(amount);
}

/**
 * Get category label for a product
 */
export function getCategoryLabel(category: CategoryKey): string {
  const cat = CATEGORIES.find((c) => c.key === category);
  return cat?.label ?? category;
}

/**
 * Get featured categories (re-export from categories)
 */
export function getFeaturedCategories() {
  return getFeaturedCategoriesFromCategories();
}