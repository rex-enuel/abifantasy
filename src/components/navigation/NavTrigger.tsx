'use client';

import { useState, useRef, useEffect } from 'react';
import { DiagonalNav } from './DiagonalNav';
import { DIAGONAL_NAV_ITEMS } from '@/lib/data/navigation';

/**
 * Navigation trigger button - opens the diagonal fullscreen navigation
 * Supports both hamburger menu and floating action button (FAB)
 */

export function NavTrigger() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* Hamburger button (desktop/tablet) */}
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(true)}
        className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-transparent hover:bg-gold-100 text-charcoal-900 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 focus:ring-offset-cream-50"
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={isOpen}
        aria-controls="diagonal-nav"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* FAB button (mobile) */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed bottom-6 right-6 z-[400] w-14 h-14 rounded-full bg-gold-500 text-white shadow-gold-lg flex items-center justify-center hover:scale-105 hover:shadow-gold transition-all focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 focus:ring-offset-cream-50"
        aria-label="Open navigation"
        aria-expanded={isOpen}
        aria-controls="diagonal-nav"
      >
        <svg
          className="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Diagonal Navigation Overlay */}
      <DiagonalNav
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={DIAGONAL_NAV_ITEMS}
      />
    </>
  );
}