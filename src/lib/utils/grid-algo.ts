import type { GridConfig, GridCalculationResult } from '@/types';

/**
 * Core algorithm for responsive product grid calculations.
 * Matches meritbeads-style small-box density with fluid responsiveness.
 */

export const DEFAULT_GRID_CONFIG: GridConfig = {
  minCardWidth: 180,    // px - minimum card width before adding column
  maxCardWidth: 280,    // px - maximum card width before adding column
  gap: 1.5,             // rem - gap between cards
  aspectRatio: 1.3,     // card height / width ratio (taller than square)
  containerPadding: 2,  // rem - horizontal padding on container
};

/**
 * Calculate optimal column count and card width for a given container width.
 * Returns the number of columns and the actual card width to use.
 */
export function calculateGridColumns(
  containerWidth: number,
  config: GridConfig = DEFAULT_GRID_CONFIG
): GridCalculationResult {
  const remToPx = 16;
  const gapPx = config.gap * remToPx;
  const paddingPx = config.containerPadding * 2 * remToPx;

  // Available width for cards
  const availableWidth = containerWidth - paddingPx;

  // Maximum possible columns based on minimum card width
  const maxColumns = Math.max(
    1,
    Math.floor((availableWidth + gapPx) / (config.minCardWidth + gapPx))
  );

  // Calculate ideal card width for maxColumns
  let cardWidth = (availableWidth - gapPx * (maxColumns - 1)) / maxColumns;

  // Clamp to maxCardWidth - if too wide, reduce columns
  if (cardWidth > config.maxCardWidth && maxColumns > 1) {
    // Recalculate with one fewer column
    const newColumns = maxColumns - 1;
    cardWidth = (availableWidth - gapPx * (newColumns - 1)) / newColumns;
    return { columns: newColumns, cardWidth: Math.min(cardWidth, config.maxCardWidth) };
  }

  // Clamp to min/max bounds
  cardWidth = Math.max(config.minCardWidth, Math.min(cardWidth, config.maxCardWidth));

  // If clamped to minCardWidth, we might fit more columns
  if (cardWidth === config.minCardWidth && maxColumns > 1) {
    const actualMaxColumns = Math.floor((availableWidth + gapPx) / (config.minCardWidth + gapPx));
    if (actualMaxColumns > maxColumns) {
      return { columns: actualMaxColumns, cardWidth: config.minCardWidth };
    }
  }

  return { columns: maxColumns, cardWidth };
}

/**
 * Calculate grid styles for CSS Grid layout
 */
export function getGridStyles(
  columns: number,
  gap: number = DEFAULT_GRID_CONFIG.gap
): React.CSSProperties {
  return {
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: `${gap}rem`,
  };
}

/**
 * Get card aspect ratio style
 */
export function getCardAspectRatio(aspectRatio: number = DEFAULT_GRID_CONFIG.aspectRatio): React.CSSProperties {
  return {
    aspectRatio: `${1 / aspectRatio}`, // CSS aspect-ratio is width/height
  };
}

/**
 * Breakpoint configurations for different screen sizes
 */
export const GRID_BREAKPOINTS = {
  mobile: { maxWidth: 640, columns: 1, minCardWidth: 160 },
  tablet: { maxWidth: 1024, columns: 2, minCardWidth: 180 },
  desktop: { maxWidth: 1440, columns: 3, minCardWidth: 200 },
  wide: { maxWidth: 1920, columns: 4, minCardWidth: 220 },
  ultraWide: { maxWidth: Infinity, columns: 5, minCardWidth: 240 },
} as const;

/**
 * Responsive grid config that adapts to container width
 * Use this in a hook with ResizeObserver
 */
export function getResponsiveGridConfig(
  containerWidth: number,
  baseConfig: GridConfig = DEFAULT_GRID_CONFIG
): GridConfig & { columns: number } {
  const { columns, cardWidth } = calculateGridColumns(containerWidth, baseConfig);
  return {
    ...baseConfig,
    columns,
    // Override min/max based on actual columns to prevent layout shift
    minCardWidth: Math.min(baseConfig.minCardWidth, cardWidth),
    maxCardWidth: Math.max(baseConfig.maxCardWidth, cardWidth),
  };
}

/**
 * Calculate total grid height for a given number of items
 */
export function calculateGridHeight(
  itemCount: number,
  columns: number,
  cardWidth: number,
  aspectRatio: number,
  gap: number
): number {
  const rows = Math.ceil(itemCount / columns);
  const cardHeight = cardWidth * aspectRatio;
  const gapPx = gap * 16;
  return rows * cardHeight + (rows - 1) * gapPx;
}