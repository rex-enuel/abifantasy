import type { DiagonalNavItem } from '@/types';

/**
 * Diagonal fullscreen navigation configuration.
 * Edit this array to add/remove/reorder nav items.
 * Each item can have a custom angle for unique positioning.
 */

export const DIAGONAL_NAV_ITEMS: DiagonalNavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
    icon: '🏠',
    angle: 0,
  },
  {
    id: 'fascinators',
    label: 'Fascinators',
    href: '/catalog/fascinators',
    icon: '🎩',
    angle: 45,
  },
  {
    id: 'boater-hats',
    label: 'Boater Hats',
    href: '/catalog/boater-hats',
    icon: '👒',
    angle: 90,
  },
  {
    id: 'bridal-fans',
    label: 'Bridal Fans',
    href: '/catalog/bridal-fans',
    icon: '🪭',
    angle: 135,
  },
  {
    id: 'custom',
    label: 'Custom Pieces',
    href: '/catalog/custom',
    icon: '✨',
    angle: 180,
  },
  {
    id: 'about',
    label: 'Our Story',
    href: '/about',
    icon: '📖',
    angle: 225,
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '/contact',
    icon: '💌',
    angle: 270,
  },
];

/**
 * Get navigation items sorted by angle (for diagonal layout)
 */
export function getSortedNavItems(): DiagonalNavItem[] {
  return [...DIAGONAL_NAV_ITEMS].sort((a, b) => a.angle - b.angle);
}

/**
 * Get navigation item by ID
 */
export function getNavItemById(id: string): DiagonalNavItem | undefined {
  return DIAGONAL_NAV_ITEMS.find((item) => item.id === id);
}

/**
 * Get category navigation items only (excludes home, about, contact)
 */
export function getCategoryNavItems(): DiagonalNavItem[] {
  return DIAGONAL_NAV_ITEMS.filter(
    (item) => !['home', 'about', 'contact'].includes(item.id)
  );
}

/**
 * Navigation trigger types
 */
export type NavTriggerType = 'hamburger' | 'fab' | 'both';

export const NAV_TRIGGER_CONFIG = {
  type: 'both' as NavTriggerType, // 'hamburger' | 'fab' | 'both'
  fabPosition: 'bottom-right' as 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left',
  hamburgerPosition: 'top-right' as 'top-left' | 'top-right',
  showLabels: true, // Show text labels next to icons
} as const;