import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink, CheckCircle2, Info } from 'lucide-react';
import TechSpecsMatrix from '@/components/TechSpecsMatrix';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS } from '@/lib/data';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    handle: product.handle,
  }));
}

export function generateMetadata({ params }: { params: { handle: string } }) {
  const product = PRODUCTS.find((p) => p.handle === params.handle);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: product.title + ' | RUIPRO Official Showcase',
    description: product.description,
  };
}

export default function ProductDetailPage({
  params,
}: {
  params: { handle: string };
}) {
  const product = PRODUCTS.find((p) => p.handle === params.handle);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter((p) => p.handle !== product.handle && p.category === product.category).slice(0, 4);
  const fallbackRelated = relatedProducts.length > 0 ? relatedProducts : PRODUCTS.filter((p) => p.handle !== product.handle).slice(0, 4);

  return (
    <div className="space-y-16 pb-20 pt-8">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-xs text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[#F16D2C] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#F16D2C] transition-colors">Products</Link>
          <span>/</span>
          <span className="text-slate-800 font-medium truncate max-w-xs">{product.shortTitle || product.title}</span>
        </nav>
      </div>

      {/* Main Product Hero Details - G01: Square corners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Gallery Area - G01 & P02: Square corners, no promo badge */}
          <div className="space-y-4">
            <div className="relative aspect-square w-full bg-white border border-slate-200 overflow-hidden shadow-2xs">
              <Image
                src={product.images[0] || '/images/products/ruipro-8k-gen4ak-detachable-full-fiber-armored-hdmi-cable/image_1.jpg'}
                alt={product.title}
                fill
                className="object-contain p-6"
                priority
              />
            </div>

            {/* Thumbnail Grid - G01: Square corners */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <div key={idx} className="relative aspect-square bg-white border border-slate-200 overflow-hidden hover:border-[#F16D2C] transition-colors">
                    <Image
                      src={img}
                      alt={product.shortTitle + ' angle ' + (idx + 1)}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Commercial Info and Buy Action */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{product.category}</span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-heading mt-1 mb-2">
                {product.title}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                {product.description || product.tagline}
              </p>
            </div>

            {/* D01: Price box removed entirely */}

            {/* Key Feature Highlights */}
            {product.highlights && product.highlights.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Key Features:</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#F16D2C] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* D02 & D04: Available Lengths as Plain Text with Editable Heading. Condition-guarded */}
            {product.lengthsText && (
              <div className="pt-2 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Available Lengths
                </h3>
                <p className="text-sm text-slate-700 font-medium">
                  {product.lengthsText}
                </p>
              </div>
            )}

            {/* Primary Action Button - D01: Official-store button as the only purchase action; 8px radius per G01 */}
            <div className="pt-4 border-t border-slate-200">
              <a
                href={product.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#F16D2C] hover:bg-[#d9571f] text-white py-3.5 px-6 rounded-[8px] font-semibold text-sm transition-all shadow-md active:scale-95"
              >
                <span>Buy on Official Store (ruipro.store)</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* D03 & D04: Optional Directional Optical Installation Notice - Subtle light background strip with square corners */}
      {product.installationNotice?.heading && product.installationNotice?.content && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-5 bg-slate-50 border border-slate-200 flex items-start gap-3.5 text-slate-800">
            <Info className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-slate-900">
                {product.installationNotice.heading}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {product.installationNotice.content}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Specifications Matrix */}
      {product.specs && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TechSpecsMatrix product={product} />
        </section>
      )}

      {/* Related Products - P03: 2-column on mobile */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
              Related RUIPRO Solutions
            </h2>
            <p className="text-xs text-slate-500 mt-1">Explore complementary cables and modules in this series.</p>
          </div>
          <Link href="/products" className="text-xs font-semibold text-[#F16D2C] hover:text-[#d9571f] transition-colors">
            View All Products &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {fallbackRelated.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
