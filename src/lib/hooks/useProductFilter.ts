'use client';

import { useState, useMemo, useCallback } from 'react';
import { Product, CategoryKey } from '@/types';
import { CATEGORIES } from '@/lib/data/categories';

interface ProductFilters {
  category: CategoryKey | 'all';
  searchQuery: string;
  tags: string[];
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | 'newest';
  priceRange: [number, number] | null;
  inStockOnly: boolean;
}

interface UseProductFilterReturn {
  filteredProducts: Product[];
  filters: ProductFilters;
  setCategory: (category: CategoryKey | 'all') => void;
  setSearchQuery: (query: string) => void;
  setTags: (tags: string[]) => void;
  addTag: (tag: string) => void;
  removeTag: (tag: string) => void;
  setSortBy: (sort: ProductFilters['sortBy']) => void;
  setPriceRange: (range: [number, number] | null) => void;
  setInStockOnly: (value: boolean) => void;
  clearFilters: () => void;
  activeFilterCount: number;
}

const initialFilters: ProductFilters = {
  category: 'all',
  searchQuery: '',
  tags: [],
  sortBy: 'featured',
  priceRange: null,
  inStockOnly: false,
};

export function useProductFilter(products: Product[]): UseProductFilterReturn {
  const [filters, setFilters] = useState<ProductFilters>(initialFilters);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (filters.category !== 'all') {
      result = result.filter((p) => p.category === filters.category);
    }

    // Search query filter
    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query)) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Tags filter (AND logic - product must have ALL selected tags)
    if (filters.tags.length > 0) {
      result = result.filter((p) => filters.tags.every((tag) => p.tags.includes(tag)));
    }

    // Price range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      result = result.filter((p) => p.price.amount >= min && p.price.amount <= max);
    }

    // In stock filter
    if (filters.inStockOnly) {
      result = result.filter((p) => p.inventory === 'in-stock');
    }

    // Sorting
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.price.amount - b.price.amount;
        case 'price-desc':
          return b.price.amount - a.price.amount;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'newest':
          return b.id.localeCompare(a.id); // Assuming newer IDs are "larger"
        case 'featured':
        default:
          // Featured first, then by name
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [products, filters]);

  const setCategory = useCallback((category: CategoryKey | 'all') => {
    setFilters((prev) => ({ ...prev, category }));
  }, []);

  const setSearchQuery = useCallback((searchQuery: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }));
  }, []);

  const setTags = useCallback((tags: string[]) => {
    setFilters((prev) => ({ ...prev, tags }));
  }, []);

  const addTag = useCallback((tag: string) => {
    setFilters((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags : [...prev.tags, tag],
    }));
  }, []);

  const removeTag = useCallback((tag: string) => {
    setFilters((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  }, []);

  const setSortBy = useCallback((sortBy: ProductFilters['sortBy']) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  }, []);

  const setPriceRange = useCallback((priceRange: [number, number] | null) => {
    setFilters((prev) => ({ ...prev, priceRange }));
  }, []);

  const setInStockOnly = useCallback((inStockOnly: boolean) => {
    setFilters((prev) => ({ ...prev, inStockOnly }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'all') count++;
    if (filters.searchQuery.trim()) count++;
    if (filters.tags.length > 0) count++;
    if (filters.priceRange) count++;
    if (filters.inStockOnly) count++;
    return count;
  }, [filters]);

  return {
    filteredProducts,
    filters,
    setCategory,
    setSearchQuery,
    setTags,
    addTag,
    removeTag,
    setSortBy,
    setPriceRange,
    setInStockOnly,
    clearFilters,
    activeFilterCount,
  };
}

// Helper to get all unique tags from products
export function getAllTags(products: Product[]): string[] {
  const tagSet = new Set<string>();
  products.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet).sort();
}

// Helper to get price range from products
export function getPriceRange(products: Product[]): [number, number] {
  if (products.length === 0) return [0, 0];
  const prices = products.map((p) => p.price.amount);
  return [Math.min(...prices), Math.max(...prices)];
}

// Sort options for UI
export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
  { value: 'newest', label: 'Newest First' },
] as const;