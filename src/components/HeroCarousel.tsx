"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { HERO_SLIDES } from '@/lib/data';

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div
      className="relative w-full overflow-hidden bg-slate-950 aspect-[2000/850] min-h-[380px] sm:min-h-[460px] md:min-h-[520px] select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides with independent background images and editable text/button overlays per H01 */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            className={'absolute inset-0 transition-opacity duration-700 ease-in-out ' + (
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            )}
          >
            {/* Background Image (replaceable independently) */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover object-center"
                priority={index === 0}
              />
              {/* Subtle dark gradient overlay to ensure text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
            </div>

            {/* Editable Content Overlay - Desktop: Title towards lower left, button towards right; Mobile: vertical stack */}
            <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col justify-end pb-12 sm:pb-16 md:pb-20">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8">
                {/* Text Block (Lower Left) */}
                <div className="max-w-2xl space-y-1.5 sm:space-y-2">
                  <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight drop-shadow-md font-heading">
                    {slide.title}
                  </h1>
                  {slide.description && (
                    <p className="text-xs sm:text-sm md:text-base text-slate-200 line-clamp-2 drop-shadow">
                      {slide.description}
                    </p>
                  )}
                </div>

                {/* Primary Action Button (Towards the Right) - 8px radius per G01 */}
                <div className="shrink-0 pt-2 md:pt-0">
                  <a
                    href={slide.buttonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#F16D2C] hover:bg-[#d9571f] text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-[8px] text-xs sm:text-sm font-semibold transition-all shadow-lg shadow-black/40 hover:scale-[1.02] active:scale-95"
                  >
                    <span>{slide.buttonLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-90" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 bg-black/40 hover:bg-[#F16D2C] text-white backdrop-blur-sm border border-white/20 transition-all flex items-center justify-center rounded-none opacity-80 hover:opacity-100"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 bg-black/40 hover:bg-[#F16D2C] text-white backdrop-blur-sm border border-white/20 transition-all flex items-center justify-center rounded-none opacity-80 hover:opacity-100"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Pagination Indicator Dots */}
      <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={'h-2 transition-all ' + (
              idx === currentSlide ? 'w-6 bg-[#F16D2C]' : 'w-2 bg-white/60 hover:bg-white'
            )}
            aria-label={'Go to slide ' + (idx + 1)}
          />
        ))}
      </div>
    </div>
  );
}
