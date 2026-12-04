"use client";

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { ReviewItem } from '@/lib/data';

interface ReviewsCarouselProps {
  reviews: ReviewItem[];
}

function ReviewCard({ review }: { review: ReviewItem }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.quote.length > 150;

  return (
    <div className="bg-white border border-slate-200 p-6 sm:p-8 flex flex-col justify-between hover:border-slate-300 transition-colors shadow-2xs h-full">
      <div>
        <Quote className="w-6 h-6 text-[#F16D2C]/40 mb-3" />
        <p className="text-[15px] text-slate-600 leading-[1.5] italic">
          &ldquo;{isLong && !expanded ? `${review.quote.slice(0, 140)}...` : review.quote}&rdquo;
        </p>
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-sm font-semibold text-[#F16D2C] hover:text-[#d9571f] hover:underline mt-3 inline-flex items-center cursor-pointer focus:outline-none"
          >
            {expanded ? 'Read less' : 'Read more'}
          </button>
        )}
      </div>
      <div className="pt-4 border-t border-slate-100 mt-5">
        <div className="font-bold text-[15px] text-slate-900 font-heading">{review.author}</div>
        <div className="text-xs text-[#F16D2C] font-medium truncate mt-0.5">{review.cable}</div>
        <div className="text-xs text-slate-400 mt-0.5">{review.source}</div>
      </div>
    </div>
  );
}

export default function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);

  const nextReview = () => {
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const currentReviews = [
    reviews[startIndex],
    reviews[(startIndex + 1) % reviews.length],
    reviews[(startIndex + 2) % reviews.length]
  ];

  return (
    <div className="relative">
      {/* Carousel Navigation Buttons */}
      <div className="flex justify-end items-center gap-2 mb-4">
        <button
          onClick={prevReview}
          className="p-1.5 sm:p-2 border border-slate-300 hover:border-[#F16D2C] hover:text-[#F16D2C] text-slate-600 transition-colors bg-white shadow-2xs"
          aria-label="Previous Reviews"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        <button
          onClick={nextReview}
          className="p-1.5 sm:p-2 border border-slate-300 hover:border-[#F16D2C] hover:text-[#F16D2C] text-slate-600 transition-colors bg-white shadow-2xs"
          aria-label="Next Reviews"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {currentReviews.map((rev, idx) => (
          <ReviewCard key={`${rev.author}-${idx}`} review={rev} />
        ))}
      </div>

      {/* Pagination Indicator */}
      <div className="flex justify-center items-center gap-1.5 mt-6">
        {reviews.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setStartIndex(idx)}
            className={'h-1.5 transition-all ' + (
              idx === startIndex ? 'w-5 bg-[#F16D2C]' : 'w-2 bg-slate-300 hover:bg-slate-400'
            )}
            aria-label={'Jump to review ' + (idx + 1)}
          />
        ))}
      </div>
    </div>
  );
}
