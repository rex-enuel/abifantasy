'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DiagonalNavItem } from '@/types';
import {
  calculateDiagonalPositions,
  diagonalNavVariants,
  DEFAULT_DIAGONAL_NAV_CONFIG,
  getResponsiveConfig,
} from '@/lib/utils/diagonal-nav-algo';

interface DiagonalNavProps {
  isOpen: boolean;
  onClose: () => void;
  items: DiagonalNavItem[];
}

/**
 * Fullscreen diagonal navigation overlay.
 * Items positioned along a diagonal line from top-right to bottom-left.
 * Features: keyboard navigation, focus trap, staggered animations.
 */

export function DiagonalNav({ isOpen, onClose, items }: DiagonalNavProps) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [positions, setPositions] = useState<Array<{ x: number; y: number; rotation: number; delay: number; index: number }>>([]);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Calculate positions on mount and resize
  const updatePositions = useCallback(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const viewport = { width: rect.width, height: rect.height };
      const config = getResponsiveConfig(DEFAULT_DIAGONAL_NAV_CONFIG, viewport);
      // Sort items by angle before calculating positions to match render order
      const sortedItems = [...items].sort((a, b) => a.angle - b.angle);
      const newPositions = calculateDiagonalPositions(config, viewport, sortedItems);
      setPositions(newPositions);
    }
  }, [items]);

  useEffect(() => {
    updatePositions();
    window.addEventListener('resize', updatePositions);
    return () => window.removeEventListener('resize', updatePositions);
  }, [updatePositions]);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      // Focus first item after animation starts
      setTimeout(() => {
        if (itemRefs.current[0]) {
          itemRefs.current[0]?.focus();
          setFocusedIndex(0);
        }
      }, 100);
    } else if (previousActiveElement.current) {
      previousActiveElement.current.focus();
      setFocusedIndex(-1);
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const maxIndex = items.length - 1;

      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowRight':
          e.preventDefault();
          setFocusedIndex((prev) => {
            const next = prev < maxIndex ? prev + 1 : 0;
            itemRefs.current[next]?.focus();
            return next;
          });
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
          e.preventDefault();
          setFocusedIndex((prev) => {
            const next = prev > 0 ? prev - 1 : maxIndex;
            itemRefs.current[next]?.focus();
            return next;
          });
          break;
        case 'Home':
          e.preventDefault();
          itemRefs.current[0]?.focus();
          setFocusedIndex(0);
          break;
        case 'End':
          e.preventDefault();
          itemRefs.current[maxIndex]?.focus();
          setFocusedIndex(maxIndex);
          break;
        case 'Escape':
          onClose();
          break;
        case 'Tab':
          // Focus trap handled by focus management
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, items.length, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sortedItems = [...items].sort((a, b) => a.angle - b.angle);

  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        id="diagonal-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Main navigation"
        className="fixed inset-0 z-[900] flex items-center justify-center"
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={diagonalNavVariants.container}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/60"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={diagonalNavVariants.backdrop}
          onClick={onClose}
          aria-hidden="true"
        />

        {/* Navigation items along diagonal */}
        <nav
          className="relative w-full h-full px-4 md:px-8"
          aria-label="Navigation menu"
        >
          {sortedItems.map((item, index) => {
            const position = positions[index];
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            const href = item.href;

            if (!position) return null;

            return (
              <motion.a
                key={item.id}
                ref={(el) => { itemRefs.current[index] = el; }}
                href={href}
                className="absolute flex items-center gap-3 group"
                style={{
                  left: position.x,
                  top: position.y,
                  transform: `rotate(${position.rotation}deg)`,
                  zIndex: 901,
                }}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={diagonalNavVariants.item}
                custom={position.delay}
                onClick={(e) => {
                  if (href === '/' || href.startsWith('/catalog') || href === '/about' || href === '/contact') {
                    // Internal links - close nav after navigation starts
                    onClose();
                  }
                  // External links (social) don't close
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span
                  className={`font-display text-2xl md:text-3xl lg:text-4xl font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-gold-500'
                      : 'text-charcoal-900 group-hover:text-gold-500'
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`text-3xl md:text-4xl transition-transform duration-300 ${
                    isActive ? 'text-gold-500' : 'text-charcoal-400'
                  }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </motion.a>
            );
          })}

          {/* Close hint (mobile) */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 md:hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.6, duration: 0.3 }}
          >
            <p className="text-charcoal-500 text-sm text-center px-4">
              Tap outside or press ESC to close
            </p>
          </motion.div>
        </nav>
      </motion.div>
    </AnimatePresence>
  );
}