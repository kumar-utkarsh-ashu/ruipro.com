"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-2 font-heading">Something went wrong</h1>
      <p className="text-sm text-slate-600 max-w-md mb-8">
        An unexpected error occurred. Please try again or return to our homepage.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="bg-[#F16D2C] hover:bg-[#d9571f] text-white px-6 py-2.5 rounded-[8px] text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="border border-slate-300 hover:border-slate-400 text-slate-700 px-6 py-2.5 rounded-[8px] text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
