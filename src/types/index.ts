export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryKey;
  description: string;
  images: string[];
  price: { amount: number; currency: 'USD' | 'NGN' };
  customizable: boolean;
  tags: string[];
  featured: boolean;
  inventory: 'in-stock' | 'made-to-order' | 'sold-out';
  seo: { title: string; description: string };
}

export type CategoryKey = 'fascinators' | 'boater-hats' | 'bridal-fans' | 'custom';

export interface Category {
  key: CategoryKey;
  label: string;
  description: string;
  order: number;
  icon: string;
  featured?: boolean;
}

export interface DiagonalNavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  angle: number;
}

export interface DiagonalNavConfig {
  angle: number;
  itemCount: number;
  itemSpacing: number;
  startOffset: { x: number; y: number };
  staggerDelay: number;
  enterDuration: number;
  exitDuration: number;
  easing: string;
  keyboardNavigation: boolean;
  focusTrap: boolean;
  closeOnEscape: boolean;
  closeOnOverlayClick: boolean;
}

export interface DiagonalItemPosition {
  x: number;
  y: number;
  rotation: number;
  delay: number;
  index: number;
}

export interface GridConfig {
  minCardWidth: number;
  maxCardWidth: number;
  gap: number;
  aspectRatio: number;
  containerPadding: number;
}

export interface GridCalculationResult {
  columns: number;
  cardWidth: number;
}