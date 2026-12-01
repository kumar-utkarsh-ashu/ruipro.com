import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <h1 className="text-6xl font-extrabold text-[#F16D2C] mb-4">404</h1>
      <h2 className="text-2xl font-bold text-slate-900 mb-2 font-heading">Page Not Found</h2>
      <p className="text-sm text-slate-600 max-w-md mb-8">
        The page you are looking for does not exist or has been moved. Explore our product catalog or return to the homepage.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="bg-[#F16D2C] hover:bg-[#d9571f] text-white px-6 py-2.5 rounded-[8px] text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          Return Home
        </Link>
        <Link
          href="/products"
          className="border border-slate-300 hover:border-slate-400 text-slate-700 px-6 py-2.5 rounded-[8px] text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          View Products
        </Link>
      </div>
    </div>
  );
}
