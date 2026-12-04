import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Cable, Layers, Globe, ChevronRight, Building2, Users, UserCheck, Flag, Star, Compass, Infinity } from 'lucide-react';
import HeroCarousel from '@/components/HeroCarousel';
import ProductCard from '@/components/ProductCard';
import ReviewsCarousel from '@/components/ReviewsCarousel';
import { PRODUCTS, REVIEWS, APPLICATIONS, NEWS_ARTICLES } from '@/lib/data';

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 4);
  const latestNews = NEWS_ARTICLES.slice(0, 3);

  return (
    <div className="w-full">
      {/* 1. Hero Carousel - H01: Editable banner text & CTA, independent background, G03: Orange distributor strip removed */}
      <section aria-label="Featured Banners and Announcements" className="w-full">
        <HeroCarousel />
      </section>

      {/* Main Content Sections */}
      <div className="py-20 sm:py-24 space-y-20 sm:space-y-28">
        {/* 2. Brand Introduction & 4 Core Feature Pillars - H02 */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
              Welcome to the Official RUIPRO Website!
            </h2>
            <div className="w-20 h-0.5 bg-[#F16D2C] mx-auto mt-5 mb-7" />
            <p className="text-[15px] text-slate-600 leading-[1.5] mb-5">
              RUIPRO is known for fiber optic cables that deliver reliable performance over long distances. Designed for home theaters, gaming setups, professional AV systems, and integrated AV systems, our products bring clear signals and practical design to the spaces where people watch, play, and work.
            </p>
            <p className="text-[15px] text-slate-600 leading-[1.5]">
              Our range spans active optical cables, full-fiber solutions, detachable connectivity systems, and installation accessories. Throughout the range, we focus on the details that matter: dependable transmission, flexible cable routing, and ease of installation.
            </p>
          </div>

          {/* 4 Feature Items - H02: Exact copy, increased icon size, square visual direction */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="bg-white p-7 sm:p-8 border border-slate-200 hover:border-[#F16D2C] transition-colors">
              <div className="w-14 h-14 bg-orange-50 text-[#F16D2C] flex items-center justify-center mb-5">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-3 font-heading">Long-Distance Connectivity</h3>
              <p className="text-[15px] text-slate-600 leading-[1.5]">
                Optical solutions for extended AV connections.
              </p>
            </div>

            <div className="bg-white p-7 sm:p-8 border border-slate-200 hover:border-[#F16D2C] transition-colors">
              <div className="w-14 h-14 bg-orange-50 text-[#F16D2C] flex items-center justify-center mb-5">
                <Cable className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-3 font-heading">Flexible Installation</h3>
              <p className="text-[15px] text-slate-600 leading-[1.5]">
                Slim cables for practical routing.
              </p>
            </div>

            <div className="bg-white p-7 sm:p-8 border border-slate-200 hover:border-[#F16D2C] transition-colors">
              <div className="w-14 h-14 bg-orange-50 text-[#F16D2C] flex items-center justify-center mb-5">
                <Layers className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-3 font-heading">Modular Solutions</h3>
              <p className="text-[15px] text-slate-600 leading-[1.5]">
                Detachable systems for easier upgrades.
              </p>
            </div>

            <div className="bg-white p-7 sm:p-8 border border-slate-200 hover:border-[#F16D2C] transition-colors">
              <div className="w-14 h-14 bg-orange-50 text-[#F16D2C] flex items-center justify-center mb-5">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-3 font-heading">Armored Protection</h3>
              <p className="text-[15px] text-slate-600 leading-[1.5]">
                Steel-armored options for added cable protection.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Featured Products Showcase - P02 & P03: Open grid, 2-col mobile, Explore All Products */}
        <section className="bg-slate-50 py-20 sm:py-24 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
                  Featured Products
                </h2>
                <p className="text-[15px] text-slate-600 mt-2 leading-[1.5]">
                  Explore our cables and modular connectivity solutions.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F16D2C] hover:text-[#d9571f] transition-colors"
              >
                <span>Explore All Products</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* P03: 2 columns on mobile */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* 4. Trust Numbers & Metrics */}
        <section className="relative w-full bg-slate-950 text-white py-20 sm:py-24 px-4 border-y border-slate-800 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/backgrounds/earth-bg.jpg"
              alt="RUIPRO Global Reach"
              fill
              className="object-cover object-center opacity-90"
            />
            <div className="absolute inset-0 bg-slate-950/25" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <div className="w-12 h-12 mx-auto mb-3 text-[#F16D2C] flex items-center justify-center">
                  <Building2 className="w-10 h-10" />
                </div>
                <div className="text-4xl sm:text-6xl font-extrabold text-[#F16D2C] font-heading mb-2">
                  11
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-300">
                  Years Of Establishment
                </div>
              </div>

              <div>
                <div className="w-12 h-12 mx-auto mb-3 text-[#F16D2C] flex items-center justify-center">
                  <Users className="w-10 h-10" />
                </div>
                <div className="text-4xl sm:text-6xl font-extrabold text-[#F16D2C] font-heading mb-2">
                  37
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-300">
                  Total Dedicated Employees
                </div>
              </div>

              <div>
                <div className="w-12 h-12 mx-auto mb-3 text-[#F16D2C] flex items-center justify-center">
                  <Globe className="w-10 h-10" />
                </div>
                <div className="text-4xl sm:text-6xl font-extrabold text-[#F16D2C] font-heading mb-2">
                  39
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-300">
                  International Distributors
                </div>
              </div>

              <div>
                <div className="w-12 h-12 mx-auto mb-3 text-[#F16D2C] flex items-center justify-center">
                  <UserCheck className="w-10 h-10" />
                </div>
                <div className="text-4xl sm:text-6xl font-extrabold text-[#F16D2C] font-heading mb-2">
                  315,489
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-300">
                  Cumulative Users
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Real-World Applications - Square containers per G01 */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
              Application
            </h2>
            <div className="w-16 h-0.5 bg-[#F16D2C] mx-auto mt-4 mb-6" />
            <p className="text-[15px] text-slate-600 leading-[1.5]">
              From home theaters to commercial AV and integrated systems, RUIPRO brings reliable fiber optic connectivity to a wide range of installations. Whether connecting a projector to an equipment rack or linking displays across a venue, our solutions are designed for long cable runs, flexible routing, and straightforward installation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {APPLICATIONS.map((app) => (
              <div key={app.id} className="group bg-white border border-slate-200 overflow-hidden hover:border-slate-300 transition-all">
                <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={app.image}
                    alt={app.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-bold text-lg text-slate-900 font-heading mb-2.5">{app.title}</h3>
                  <p className="text-[15px] text-slate-600 leading-[1.5]">{app.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Core Brand Values */}
        <section className="bg-slate-50 py-20 sm:py-24 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">Our Core Values</h2>
              <div className="w-16 h-0.5 bg-[#F16D2C] mx-auto mt-4 mb-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
              <div className="bg-white p-7 sm:p-8 border border-slate-200 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-teal-500 text-white flex items-center justify-center mb-4 shadow-2xs">
                  <Flag className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 font-heading">Goal</h3>
                <div className="w-6 h-0.5 bg-teal-500 mx-auto mb-3.5" />
                <p className="text-[15px] text-slate-600 leading-[1.5]">
                  To continue on as the best HDMI Fibre cable leaders in our field
                </p>
              </div>

              <div className="bg-white p-7 sm:p-8 border border-slate-200 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center mb-4 shadow-2xs">
                  <Star className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 font-heading">Process</h3>
                <div className="w-6 h-0.5 bg-blue-600 mx-auto mb-3.5" />
                <p className="text-[15px] text-slate-600 leading-[1.5]">
                  We have the best know how and equipment currently available
                </p>
              </div>

              <div className="bg-white p-7 sm:p-8 border border-slate-200 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-[#F16D2C] text-white flex items-center justify-center mb-4 shadow-2xs">
                  <Compass className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 font-heading">Vision</h3>
                <div className="w-6 h-0.5 bg-[#F16D2C] mx-auto mb-3.5" />
                <p className="text-[15px] text-slate-600 leading-[1.5]">
                  Be up to date with AV trends &amp; produce best cables possible
                </p>
              </div>

              <div className="bg-white p-7 sm:p-8 border border-slate-200 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-lime-600 text-white flex items-center justify-center mb-4 shadow-2xs">
                  <Infinity className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 font-heading">Mission</h3>
                <div className="w-6 h-0.5 bg-lime-600 mx-auto mb-3.5" />
                <p className="text-[15px] text-slate-600 leading-[1.5]">
                  To produce the best HDMI Fibre cables on the planet
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Customer Reviews Carousel - H03: Expanded reviews with prev/next navigation */}
        <section className="relative w-full bg-slate-950 py-20 sm:py-24 border-y border-slate-800 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/backgrounds/8.jpg"
              alt="Home Theater Customer Reviews"
              fill
              className="object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-slate-950/35" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading">
                Reviews
              </h2>
              <div className="w-16 h-0.5 bg-[#F16D2C] mx-auto mt-4 mb-4" />
            </div>

            <ReviewsCarousel reviews={REVIEWS} />
          </div>
        </section>

        {/* 8. News Teaser */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
              News
            </h2>
            <div className="w-16 h-0.5 bg-[#F16D2C] mx-auto mt-4 mb-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {latestNews.map((news) => (
              <div key={news.id} className="bg-white border border-slate-200 overflow-hidden hover:border-slate-300 transition-all flex flex-col">
                <div className="relative aspect-video w-full bg-slate-100">
                  <Image
                    src={news.image || '/images/news/01.jpg'}
                    alt={news.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col flex-grow">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span className="bg-orange-50 text-[#F16D2C] font-semibold px-2.5 py-1 text-xs">{news.category}</span>
                    <span>{news.date}</span>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-3 line-clamp-2 font-heading leading-snug">
                    <Link href={'/news/' + news.slug} className="hover:text-[#F16D2C] transition-colors">
                      {news.title}
                    </Link>
                  </h3>
                  <p className="text-[15px] text-slate-600 line-clamp-2 mb-5 flex-grow leading-[1.5]">
                    {news.excerpt}
                  </p>
                  <Link
                    href={'/news/' + news.slug}
                    className="text-sm font-semibold text-[#F16D2C] hover:text-[#d9571f] flex items-center gap-1.5 mt-auto"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 border border-[#F16D2C] text-[#F16D2C] hover:bg-[#F16D2C] hover:text-white px-6 py-2.5 rounded-[8px] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>View More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* 9. Callout Strip: Creating a High-Quality Media Room */}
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
