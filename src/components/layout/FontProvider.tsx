'use client';

import { Inter, Playfair_Display, DM_Sans } from 'next/font/google';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

/**
 * Font loading provider with fallback handling.
 * Loads Google Fonts and applies CSS variables when ready.
 * Falls back to system fonts if Google Fonts fail to load.
 */

// Load fonts with subsets and display swap
const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-playfair-display',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-dm-sans',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
});

// Context for font loading state
interface FontContextValue {
  fontsLoaded: boolean;
  fontsFailed: boolean;
}

const FontContext = createContext<FontContextValue>({
  fontsLoaded: false,
  fontsFailed: false,
});

export function useFonts() {
  return useContext(FontContext);
}

interface FontProviderProps {
  children: ReactNode;
}

export function FontProvider({ children }: FontProviderProps) {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [fontsFailed, setFontsFailed] = useState(false);

  useEffect(() => {
    // Check if fonts are loaded via document.fonts API
    const checkFonts = async () => {
      try {
        // Wait for fonts to load (with timeout)
        await Promise.race([
          document.fonts.ready,
          new Promise((_, reject) => setTimeout(() => reject(new Error('Font load timeout')), 10000)),
        ]);

        // Verify our specific fonts are available
        const hasPlayfair = document.fonts.check('16px "Playfair Display"');
        const hasDMSans = document.fonts.check('16px "DM Sans"');

        if (hasPlayfair && hasDMSans) {
          setFontsLoaded(true);
        } else {
          // Fonts might still be loading, give them a moment
          setTimeout(() => {
            if (document.fonts.check('16px "Playfair Display"') && document.fonts.check('16px "DM Sans"')) {
              setFontsLoaded(true);
            } else {
              setFontsFailed(true);
            }
          }, 1000);
        }
      } catch {
        setFontsFailed(true);
      }
    };

    checkFonts();
  }, []);

  // Apply font CSS variables to document root
  useEffect(() => {
    if (fontsLoaded || fontsFailed) {
      const root = document.documentElement;
      root.style.setProperty('--font-display', '"Playfair Display", Georgia, serif');
      root.style.setProperty('--font-body', '"DM Sans", -apple-system, BlinkMacSystemFont, sans-serif');
      root.classList.add('fonts-ready');
    }
  }, [fontsLoaded, fontsFailed]);

  const fontClassNames = `${playfairDisplay.variable} ${dmSans.variable} ${inter.variable}`;

  return (
    <FontContext.Provider value={{ fontsLoaded, fontsFailed }}>
      <div className={fontClassNames}>{children}</div>
    </FontContext.Provider>
  );
}

/**
 * Hook to conditionally render content after fonts load
 * Prevents layout shift / flash of unstyled text
 */
export function useFontsLoaded() {
  const { fontsLoaded, fontsFailed } = useFonts();
  return fontsLoaded || fontsFailed; // Show content once fonts load OR fail (fallback)
}