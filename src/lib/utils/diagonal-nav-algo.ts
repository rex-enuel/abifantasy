import type { DiagonalNavConfig, DiagonalItemPosition, DiagonalNavItem } from '@/types';

/**
 * Core algorithm for diagonal fullscreen navigation layout.
 * Calculates positions for nav items distributed along a diagonal line.
 */

export const DEFAULT_DIAGONAL_NAV_CONFIG: DiagonalNavConfig = {
  // Visual
  angle: 45,                    // Diagonal angle in degrees (45 = top-right to bottom-left)
  itemCount: 7,                 // Number of nav items
  itemSpacing: 3.5,             // Gap between items (rem)
  startOffset: { x: 5, y: 5 },  // Top-right origin offset (rem)

  // Animation
  staggerDelay: 80,             // ms between item animations
  enterDuration: 500,           // ms
  exitDuration: 300,            // ms
  easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',

  // Interaction
  keyboardNavigation: true,
  focusTrap: true,
  closeOnEscape: true,
  closeOnOverlayClick: true,
};

/**
 * Calculate diagonal positions for navigation items.
 * Distributes items along a diagonal line from top-right toward bottom-left.
 */
export function calculateDiagonalPositions(
  config: DiagonalNavConfig,
  viewport: { width: number; height: number },
  items: DiagonalNavItem[]
): DiagonalItemPosition[] {
  const { angle, itemSpacing, startOffset } = config;

  // Convert angle to radians
  const angleRad = (angle * Math.PI) / 180;

  // Convert rem to pixels (assuming 16px base)
  const remToPx = 16;
  const spacingPx = itemSpacing * remToPx;
  const offsetX = startOffset.x * remToPx;
  const offsetY = startOffset.y * remToPx;

  // Start from top-right corner
  const startX = viewport.width - offsetX;
  const startY = offsetY;

  // Calculate positions along diagonal line
  // Line equation: y - startY = tan(angle) * (x - startX)
  // For 45°: tan(45°) = 1, so y = x - startX + startY
  const tanAngle = Math.tan(angleRad);

  return items.map((item, index) => {
    // Distance along diagonal for this item
    const distance = index * spacingPx;

    // Calculate x, y offset along diagonal
    // For a line at angle θ: x = distance * cos(θ), y = distance * sin(θ)
    // But we're going from top-right toward bottom-left, so x decreases, y increases
    const deltaX = -distance * Math.cos(angleRad);
    const deltaY = distance * Math.sin(angleRad);

    const x = startX + deltaX;
    const y = startY + deltaY;

    // Clamp to viewport bounds with padding
    const padding = 2 * remToPx;
    const clampedX = Math.max(padding, Math.min(viewport.width - padding, x));
    const clampedY = Math.max(padding, Math.min(viewport.height - padding, y));

    // Per-item rotation (optional, can use item.angle for custom rotation)
    const rotation = item.angle ?? 0;

    return {
      x: clampedX,
      y: clampedY,
      rotation,
      delay: index * config.staggerDelay,
      index,
    };
  });
}

/**
 * Framer Motion animation variants for diagonal nav.
 * Edit these to change animation feel (spring vs ease, overshoot, etc.)
 */
export const diagonalNavVariants = {
  container: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  },
  item: {
    hidden: { opacity: 0, x: 100, y: -100, rotate: -15 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
    exit: {
      opacity: 0,
      x: -100,
      y: 100,
      rotate: 15,
      transition: { duration: 0.3 },
    },
  },
  backdrop: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  },
};

/**
 * Alternative spring-based variants (uncomment to use)
 */
// export const diagonalNavSpringVariants = {
//   container: {
//     hidden: {},
//     visible: { transition: { staggerChildren: 0.06 } },
//   },
//   item: {
//     hidden: { opacity: 0, x: 80, y: -80, scale: 0.9 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       y: 0,
//       scale: 1,
//       transition: { type: 'spring', stiffness: 200, damping: 20 },
//     },
//     exit: {
//       opacity: 0,
//       x: -80,
//       y: 80,
//       scale: 0.9,
//       transition: { type: 'spring', stiffness: 200, damping: 25 },
//     },
//   },
// };

/**
 * Get CSS transform string for an item position
 */
export function getItemTransform(position: DiagonalItemPosition): string {
  return `translate(${position.x}px, ${position.y}px) rotate(${position.rotation}deg)`;
}

/**
 * Calculate responsive config based on viewport
 */
export function getResponsiveConfig(
  baseConfig: DiagonalNavConfig,
  viewport: { width: number; height: number }
): DiagonalNavConfig {
  const isMobile = viewport.width < 768;
  const isTablet = viewport.width >= 768 && viewport.width < 1024;

  if (isMobile) {
    return {
      ...baseConfig,
      angle: 35,           // Shallower angle on mobile
      itemSpacing: 2.5,    // Tighter spacing
      staggerDelay: 60,
    };
  }

  if (isTablet) {
    return {
      ...baseConfig,
      angle: 40,
      itemSpacing: 3,
      staggerDelay: 70,
    };
  }

  return baseConfig;
}