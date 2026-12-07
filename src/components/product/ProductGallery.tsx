'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
  images: string[];
  selectedIndex: number;
  onSelectImage: (index: number) => void;
  productName: string;
}

/**
 * Product image gallery with thumbnail navigation
 * Features: main image, thumbnail strip, keyboard navigation
 */
export function ProductGallery({ images, selectedIndex, onSelectImage, productName }: ProductGalleryProps) {
  const validImages = images.filter(Boolean);

  if (validImages.length === 0) {
    return (
      <div className="aspect-[1/1.3] bg-cream-100 rounded-xl flex items-center justify-center">
        <svg className="w-24 h-24 text-charcoal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2v12a2 2 0 002 2z" />
        </svg>
      </div>
    );
  }

  // Auto-play carousel
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay || validImages.length <= 1) return;
    const interval = setInterval(() => {
      onSelectImage((selectedIndex + 1) % validImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [autoPlay, selectedIndex, validImages.length, onSelectImage]);

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-[1/1.3] rounded-xl overflow-hidden bg-cream-50">
        <Image
          src={validImages[selectedIndex]}
          alt={`${productName} - view ${selectedIndex + 1} of ${validImages.length}`}
          fill
          priority={selectedIndex === 0}
          className="object-cover transition-opacity duration-300"
          sizes="(max-width: 768px) 100vw, 50vw"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        />

        {/* Image counter */}
        {validImages.length > 1 && (
          <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-1">
            {validImages.map((_, index) => (
              <button
                key={index}
                onClick={() => onSelectImage(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === selectedIndex ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Hover to pause auto-play */}
        <div
          className="absolute inset-0"
          onMouseEnter={() => setAutoPlay(false)}
          onMouseLeave={() => setAutoPlay(validImages.length > 1)}
        />
      </div>

      {/* Thumbnails */}
      {validImages.length > 1 && (
        <div
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
          role="tablist"
          aria-label="Product images"
        >
          {validImages.map((image, index) => (
            <button
              key={index}
              role="tab"
              aria-selected={index === selectedIndex}
              aria-label={`View image ${index + 1} of ${validImages.length}`}
              onClick={() => onSelectImage(index)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' && index < validImages.length - 1) {
                  e.preventDefault();
                  onSelectImage(index + 1);
                } else if (e.key === 'ArrowLeft' && index > 0) {
                  e.preventDefault();
                  onSelectImage(index - 1);
                }
              }}
              className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                index === selectedIndex
                  ? 'border-gold-500 ring-2 ring-gold-500 ring-offset-2'
                  : 'border-transparent hover:border-gold-300'
              }`}
            >
              <Image
                src={image}
                alt=""
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}