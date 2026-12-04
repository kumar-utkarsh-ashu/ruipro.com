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
    <div className="space-y-20 sm:space-y-24">
      {/* 1. Header with Image Background - A01: Replace dark grey block */}
      <section className="relative bg-slate-950 text-white py-24 sm:py-28 border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/backgrounds/986.jpg"
            alt="RUIPRO News and Industry Updates"
            fill
            className="object-cover object-center opacity-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/50 to-slate-950/60" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold font-heading mb-5">
            News &amp; Media
          </h1>
          <div className="w-20 h-0.5 bg-[#F16D2C] mx-auto mb-7" />
          <p className="text-[15px] text-slate-200 leading-[1.5]">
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
              <div className="p-7 flex flex-col flex-grow">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{article.date}</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-[#F16D2C] transition-colors line-clamp-2 mb-3.5 font-heading leading-snug">
                  <Link href={'/news/' + article.slug}>
                    {article.title}
                  </Link>
                </h2>
                <p className="text-[15px] text-slate-600 line-clamp-3 mb-6 flex-grow leading-[1.5]">
                  {article.excerpt}
                </p>

                <div className="pt-4 border-t border-slate-100 mt-auto">
                  <Link
                    href={'/news/' + article.slug}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F16D2C] hover:text-[#d9571f] transition-colors"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Callout Strip: Creating a High-Quality Media Room */}
      <section className="relative w-full bg-slate-900 text-white py-16 sm:py-20 px-4 border-t border-slate-800 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/backgrounds/986.jpg"
            alt="Creating a High-Quality Media Room"
            fill
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-slate-950/35" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-8 text-center sm:text-left">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading">Creating a High-Quality Media Room?</h3>
            <p className="text-[15px] text-slate-300 mt-2 leading-[1.5]">Any question or suggestion, please do not hesitate to contact us!</p>
          </div>
          <Link
            href="/contact"
            className="bg-[#F16D2C] hover:bg-[#d9571f] text-white px-8 py-3.5 rounded-[8px] text-sm font-bold uppercase tracking-wider transition-colors shrink-0 shadow-md"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
