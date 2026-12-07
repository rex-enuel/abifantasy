'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavTrigger } from '@/components/navigation/NavTrigger';

/**
 * Minimal header - logo only, navigation handled by diagonal nav
 */

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-[500] glass px-4 py-3 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-2xl md:text-3xl font-medium text-charcoal-900 tracking-tight hover:opacity-80 transition-opacity"
          aria-label="ABI-FANTASY Home"
        >
          ABI<span className="text-gold-500">-</span>FANTASY
        </Link>

        {/* Navigation trigger */}
        <nav aria-label="Main navigation">
          <NavTrigger />
        </nav>
      </div>
    </header>
  );
}