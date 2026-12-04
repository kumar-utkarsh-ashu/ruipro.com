import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Flag, Star, Compass, Infinity } from 'lucide-react';
import CertificateModal from '@/components/CertificateModal';
import { CERTIFICATES } from '@/lib/data';

export const metadata = {
  title: 'About Us | RUIPRO Fiber Optic Connectivity',
  description: 'Learn about the history, engineering philosophy, and official HDMI Forum ATC certifications behind RUIPRO and SUNIIN TECHNOLOGY CO., LIMITED.',
};

export default function AboutPage() {
  return (
    <div className="space-y-20 sm:space-y-28 pb-24">
      {/* 1. Hero Header - A01: Image background replacing dark grey block */}
      <section className="relative bg-slate-950 text-white py-24 sm:py-28 border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/backgrounds/3.jpg"
            alt="RUIPRO Engineering and Corporate Profile"
            fill
            className="object-cover object-center opacity-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/50 to-slate-950/60" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold font-heading mb-5">
            About Us
          </h1>
          <div className="w-16 h-0.5 bg-[#F16D2C] mx-auto mb-7" />
          <p className="text-[15px] text-slate-200 leading-[1.5]">
            RUIPRO is a fiber optic connectivity brand of SUNIIN TECHNOLOGY, a company established in 2015. Since introducing our first fiber optic HDMI cables in 2016, we have expanded our range to include DisplayPort cables, full-fiber solutions, detachable connectivity systems, and installation accessories.
          </p>
        </div>
      </section>

      {/* 2. Corporate Profile & Story - G01: Square styling */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
              Engineering Practical AV Connections
            </h2>
            <div className="w-16 h-0.5 bg-[#F16D2C]" />
            <p className="text-[15px] text-slate-600 leading-[1.5]">
              We develop and manufacture products for home theaters, gaming setups, professional AV systems, and integrated AV installations. Our work focuses on practical installation needs: reliable signal transmission over long distances, flexible cable routing, and connections that are easier to install, maintain, and upgrade.
            </p>
            <p className="text-[15px] text-slate-600 leading-[1.5]">
              RUIPRO has earned an international reputation for its fiber optic cables, with positive reviews across AV and technology publications, review websites, and enthusiast forums. Our products reach customers worldwide through retail channels and a network of distributors and AV resellers.
            </p>
            <p className="text-[15px] text-slate-600 leading-[1.5]">
              From product development and manufacturing to quality control and technical support, we work closely with customers and installation partners to address real connection challenges and improve the products we make.
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden border border-slate-200 bg-slate-100 shadow-2xs">
            <Image
              src="/images/banners/03_banner-conference-room_2000x821.png"
              alt="RUIPRO Engineering and Corporate Profile"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Core Values - G01: Square containers */}
      <section className="bg-slate-50 py-20 sm:py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">Our Core Values</h2>
            <div className="w-16 h-0.5 bg-[#F16D2C] mx-auto mt-4" />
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

      {/* 4. Official Certifications Vault - A02 & A03: Grouped ATC documents and preview-only display */}
      <section id="certificates" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
            Official Certifications Vault
          </h2>
          <div className="w-16 h-0.5 bg-[#F16D2C] mx-auto mt-4 mb-5" />
          <p className="text-[15px] text-slate-600 leading-[1.5]">
            RUIPRO is a brand owned by SUNIIN TECHNOLOGY CO., LIMITED, so compliance documents are issued under the SUNIIN company name.
          </p>
        </div>

        <CertificateModal certificates={CERTIFICATES} />
      </section>

      {/* 5. Global Presence and Trade Shows - A01: Image background replacing dark grey block, G01: Square container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-slate-950 text-white p-8 sm:p-12 border border-slate-800 overflow-hidden shadow-2xs">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/backgrounds/earth-bg.jpg"
              alt="Trade Shows and Events"
              fill
              className="object-cover object-center opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-950/40" />
          </div>

          <div className="relative z-10 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-2">
              Trade Shows &amp; Global Outreach
            </h2>
            <div className="w-16 h-0.5 bg-[#F16D2C] mb-4" />
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
              RUIPRO regularly showcases optical cable innovations at premier international trade events, including the Hong Kong Electronics Fair, ISE Barcelona, and InfoComm. Our leadership team meets directly with distributors and AV specialists to engineer next-generation solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#F16D2C] hover:bg-[#d9571f] text-white px-6 py-3 rounded-[8px] text-xs sm:text-sm font-semibold transition-all shadow-md"
              >
                <span>Partner with RUIPRO</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/news"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 px-6 py-3 rounded-[8px] text-xs sm:text-sm font-semibold transition-all border border-slate-700"
              >
                <span>View Trade Show News</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
