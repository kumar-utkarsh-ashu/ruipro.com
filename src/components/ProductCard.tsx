import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Product } from '@/lib/data';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images[0] || '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_1.jpg';

  return (
    <div className="bg-white border border-slate-200 flex flex-col h-full group hover:border-slate-300 transition-colors">
      {/* Product Image - P02: Open square image with NO promotional badge over image */}
      <div className="relative aspect-square w-full bg-slate-50 overflow-hidden">
        <Link href={'/products/' + product.handle} className="block w-full h-full">
          <Image
            src={primaryImage}
            alt={product.title}
            fill
            className="object-contain p-4 sm:p-6 group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
      </div>

      {/* Card Content Area - P02: Concise name, short description, no grey spec boxes */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow text-center sm:text-left">
        <div className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
          {product.category}
        </div>
        <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#F16D2C] transition-colors line-clamp-2 mb-1.5 font-heading">
          <Link href={'/products/' + product.handle}>
            {product.shortTitle || product.title}
          </Link>
        </h3>
        <p className="text-xs text-slate-600 line-clamp-2 mb-4 flex-grow">
          {product.tagline || product.description}
        </p>

        {/* Action Controls - P02: Shop on Official Store primary button (8px radius) & Product Details secondary link */}
        <div className="pt-2 space-y-2 mt-auto">
          <a
            href={product.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-1.5 bg-[#F16D2C] hover:bg-[#d9571f] text-white py-2 sm:py-2.5 px-3 rounded-[8px] text-xs font-semibold transition-colors shadow-sm active:scale-95"
          >
            <span>Shop on Official Store</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <div className="text-center pt-1">
            <Link
              href={'/products/' + product.handle}
              className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-[#F16D2C] font-medium transition-colors"
            >
              <span>Product Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
