import React, { Suspense } from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, Clock, Globe, ExternalLink } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact Us | RUIPRO Fiber Optic Connectivity',
  description: 'Get in touch with RUIPRO for technical guidance, warranty inquiries, custom optical cable lengths, or distribution partnerships.',
};

export default function ContactPage() {
  return (
    <div className="space-y-20 sm:space-y-24 pb-24">
      {/* 1. Header with Image Background - A01: Replace dark grey block */}
      <section className="relative bg-slate-950 text-white py-24 sm:py-28 border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/backgrounds/earth-bright.png"
            alt="RUIPRO Contact and Global Support"
            fill
            className="object-cover object-center opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/50 to-slate-950/80" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold font-heading mb-5">
            Contact Us
          </h1>
          <div className="w-20 h-0.5 bg-[#F16D2C] mx-auto mb-7" />
          <p className="text-[15px] text-slate-200 leading-[1.5]">
            Reach out for technical guidance, warranty inquiries, custom optical cable lengths, or international distribution partnerships.
          </p>
        </div>
      </section>

      {/* 2. Corporate Contact Info & Inquiry Form Grid - C01: Public distributor directory removed; C03: Yellow HEADQUARTERS label removed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info - G01: Square cards */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 p-7 sm:p-9 shadow-2xs space-y-7">
              <div>
                {/* C03: Yellow HEADQUARTERS badge removed above United States */}
                <h3 className="text-2xl font-bold text-slate-900 font-heading">
                  United States
                </h3>
                <p className="text-sm text-slate-500 mt-1.5">Official Brand Operations &amp; Support</p>
              </div>

              <div className="space-y-5 text-[15px] leading-[1.5] text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F16D2C] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-semibold">Address</strong>
                    <span>101 Convention Center Dr Ste 900, Las Vegas, NV 89109</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#F16D2C] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-semibold">WhatsApp Message</strong>
                    <span>+86 182 6783 3801</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#F16D2C] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-semibold">Email</strong>
                    <a href="mailto:support@ruipro.com" className="text-[#F16D2C] hover:underline">
                      support@ruipro.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#F16D2C] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-semibold">Hours</strong>
                    <span>Monday &ndash; Friday: 9:00 AM &ndash; 6:00 PM PST</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-6 border border-slate-800 space-y-3">
              <h4 className="text-sm font-bold font-heading text-slate-100 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#F16D2C]" />
                <span>Online Purchases</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Official store retail orders fulfilled worldwide via ruipro.store:
              </p>
              <a
                href="https://ruipro.store/collections/all"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#F16D2C] hover:underline"
              >
                <span>Visit ruipro.store</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form wrapped in Suspense for searchParams - C02: Direct distributor enquiries */}
          <div className="lg:col-span-2">
            <Suspense fallback={<div className="bg-white border border-slate-200 p-8">Loading form...</div>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
