import type { Category } from '@/types';

/**
 * Category definitions for ABI-FANTASY product catalog.
 * Edit this array to add/remove/reorder categories.
 * Order determines display order in navigation and filters.
 */

export const CATEGORIES: Category[] = [
  {
    key: 'fascinators',
    label: 'Fascinators',
    order: 1,
    icon: '🎩',
    description: 'Handcrafted bridal fascinators with delicate detailing',
    featured: true,
  },
  {
    key: 'boater-hats',
    label: 'Boater Hats',
    order: 2,
    icon: '👒',
    description: 'Classic boater hats reimagined for modern brides',
    featured: true,
  },
  {
    key: 'bridal-fans',
    label: 'Bridal Fans',
    order: 3,
    icon: '🪭',
    description: 'Elegant bridal fans for ceremonies and portraits',
    featured: true,
  },
  {
    key: 'custom',
    label: 'Custom Pieces',
    order: 4,
    icon: '✨',
    description: 'Bespoke millinery and accessories made to order',
    featured: false,
  },
];

/**
 * Get categories sorted by order
 */
export function getSortedCategories(): Category[] {
  return [...CATEGORIES].sort((a, b) => a.order - b.order);
}

/**
 * Get category by key
 */
export function getCategoryByKey(key: Category['key']): Category | undefined {
  return CATEGORIES.find((cat) => cat.key === key);
}

/**
 * Get featured categories for home page
 */
export function getFeaturedCategories(): Category[] {
  return CATEGORIES.filter((cat) => cat.featured).sort((a, b) => a.order - b.order);
}

/**
 * Category key type for type safety
 */
export type CategoryKey = Category['key'];

/**
 * All category keys as array
 */
export const CATEGORY_KEYS: CategoryKey[] = CATEGORIES.map((c) => c.key);

/**
 * Get category label by key
 */
export function getCategoryLabel(key: CategoryKey): string {
  const category = CATEGORIES.find((c) => c.key === key);
  return category?.label || key;
}