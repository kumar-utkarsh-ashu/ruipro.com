import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar } from 'lucide-react';
import { NEWS_ARTICLES } from '@/lib/data';

export const metadata = {
  title: 'News | RUIPRO Fiber Optic Connectivity',
  description: 'Read the latest company announcements, global distributor awards, HDMI Forum ATC certification milestones, and independent media video reviews.',
};

export default function NewsPage({
  searchParams,
}: {
  searchParams?: { category?: string };
}) {
  const selectedCategory = searchParams?.category || 'All';

  // N01: Categories in exact order per revision brief
  const categories = [
    'All',
    'Product Updates',
    'Reviews & Media',
    'Events & Exhibitions',
    'Company News',
  ];

  const filteredArticles = selectedCategory === 'All'
    ? NEWS_ARTICLES
    : NEWS_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Header with Image Background - A01: Replace dark grey block */}
      <section className="relative bg-slate-950 text-white py-20 border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/application/studio.jpg"
            alt="RUIPRO News and Industry Updates"
            fill
            className="object-cover object-center opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-bold font-heading mb-4">
            News &amp; Media
          </h1>
          <div className="w-20 h-0.5 bg-[#F16D2C] mx-auto mb-5" />
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Preserving our history of optical achievements, distributor partnerships, laboratory certifications, and verified YouTube reviews dating from 2018 to today.
          </p>
        </div>
      </section>

      {/* 2. Category Filter Bar - N01 & G01: Square styling */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-slate-100 max-w-fit mx-auto border border-slate-200">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            const href = cat === 'All' ? '/news' : '/news?category=' + encodeURIComponent(cat);
            return (
              <Link
                key={cat}
                href={href}
                className={'px-4 py-2 text-xs font-semibold transition-all rounded-[8px] ' + (
                  isSelected
                    ? 'bg-[#F16D2C] text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
                )}
              >
                {cat}
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. News Grid - G01: Square cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white border border-slate-200 overflow-hidden shadow-2xs hover:border-slate-300 transition-all flex flex-col group"
            >
              {/* Media Container */}
              <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                {article.youtubeId ? (
                  <div className="w-full h-full relative flex items-center justify-center bg-slate-900 group">
                    <iframe
                      src={'https://www.youtube.com/embed/' + article.youtubeId}
                      title={article.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      sandbox="allow-scripts allow-same-origin allow-presentation"
                      referrerPolicy="strict-origin-when-cross-origin"
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-full">
                    <Image
                      src={article.image || '/images/news/01.jpg'}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="absolute top-3 left-3 pointer-events-none">
                  <span className="bg-slate-950/85 backdrop-blur text-white text-[10px] font-bold px-2.5 py-1 shadow uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{article.date}</span>
                </div>
                <h2 className="text-base font-bold text-slate-900 group-hover:text-[#F16D2C] transition-colors line-clamp-2 mb-3 font-heading">
                  <Link href={'/news/' + article.slug}>
                    {article.title}
                  </Link>
                </h2>
                <p className="text-xs text-slate-500 line-clamp-3 mb-6 flex-grow leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="pt-4 border-t border-slate-100 mt-auto">
                  <Link
                    href={'/news/' + article.slug}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F16D2C] hover:text-[#d9571f] transition-colors"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
