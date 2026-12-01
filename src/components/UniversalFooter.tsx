import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, Mail, Phone, MapPin, Globe, ShieldCheck } from 'lucide-react';

export default function UniversalFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 font-sans">
      {/* Top Value Strip - Square containers per G01 */}
      <div className="border-b border-slate-800/80 bg-slate-900/40 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-[#F16D2C] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">HDMI Forum ATC Certified</h4>
              <p className="text-xs text-slate-400">Laboratory tested 48Gbps ultra high speed</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-[#F16D2C] shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Pure Optical Engineering</h4>
              <p className="text-xs text-slate-400">Zero loss and zero EMI over 300 meters</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-[#F16D2C] shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Dedicated Customer Support</h4>
              <p className="text-xs text-slate-400">Global response within 24 business hours</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns - F01 & F02 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-sm">
        {/* Col 1: Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative w-40 h-10">
            <Image
              src="/images/logo/RUIPRO_LOGO.png"
              alt="RUIPRO"
              fill
              className="object-contain object-left"
            />
          </div>
          <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
            RUIPRO is an international fiber optic connectivity brand under SUNIIN TECHNOLOGY CO., LIMITED. Since 2015, we have engineered active optical cables, full-fiber systems, and detachable connectivity solutions for home theaters, gaming setups, and commercial AV systems.
          </p>
          <div className="pt-2 space-y-2 text-xs text-slate-400">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#F16D2C] shrink-0 mt-0.5" />
              <span>101 Convention Center Dr Ste 900, Las Vegas, NV 89109, United States</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#F16D2C] shrink-0" />
              <a href="mailto:support@ruipro.com" className="hover:text-white transition-colors">support@ruipro.com</a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#F16D2C] shrink-0" />
              <span>+86 182 6783 3801 (WhatsApp Business)</span>
            </p>
          </div>
        </div>

        {/* Col 2: Products - F01 */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs tracking-wider uppercase">Products</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/products?category=HDMI+Cables" className="hover:text-[#F16D2C] transition-colors">HDMI Cables</Link></li>
            <li><Link href="/products?category=DisplayPort+Cables" className="hover:text-[#F16D2C] transition-colors">DisplayPort Cables</Link></li>
            <li><Link href="/products?category=Modules" className="hover:text-[#F16D2C] transition-colors">Modules</Link></li>
            <li><Link href="/products?category=Accessories" className="hover:text-[#F16D2C] transition-colors">Accessories</Link></li>
          </ul>
        </div>

        {/* Col 3: Company - F01 */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs tracking-wider uppercase">Company</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/about" className="hover:text-[#F16D2C] transition-colors">About Us</Link></li>
            <li><Link href="/news" className="hover:text-[#F16D2C] transition-colors">News</Link></li>
            <li><Link href="/about#certificates" className="hover:text-[#F16D2C] transition-colors">Certifications</Link></li>
          </ul>
        </div>

        {/* Col 4: Shop & Support - F01 & G02 */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase">Shop & Support</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://ruipro.store/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white transition-colors text-[#F16D2C] font-semibold">
                  <span>Official Store</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.amazon.com/dp/B0BTGG3GTF?th=1" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white transition-colors text-slate-400">
                  <span>Amazon</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li><Link href="/contact" className="hover:text-[#F16D2C] transition-colors">Contact Us</Link></li>
              <li><Link href="/contact?type=distributor" className="hover:text-[#F16D2C] transition-colors">Become a Distributor</Link></li>
            </ul>
          </div>

          {/* Social Media Icons moved below Shop & Support */}
          <div className="pt-2 border-t border-slate-800/80">
            <h5 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Follow Us</h5>
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/groups/ruipro.official"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RUIPRO Facebook Community"
                className="w-9 h-9 flex items-center justify-center bg-slate-900 border border-slate-800 hover:border-[#F16D2C] hover:text-[#F16D2C] text-slate-300 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/ruipro.official"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RUIPRO Instagram"
                className="w-9 h-9 flex items-center justify-center bg-slate-900 border border-slate-800 hover:border-[#F16D2C] hover:text-[#F16D2C] text-slate-300 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@ruipro1direct"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RUIPRO TikTok"
                className="w-9 h-9 flex items-center justify-center bg-slate-900 border border-slate-800 hover:border-[#F16D2C] hover:text-[#F16D2C] text-slate-300 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.95-4.48V8.75a8.19 8.19 0 0 0 4.82 1.56V6.85a4.84 4.84 0 0 1-1-.16z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-800/60 bg-black/40 px-4 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Designed and Developed by Mobrilz</p>
          <div className="flex gap-6">
            <span className="text-slate-600">Pure Optical AV Connectivity</span>
            <Link href="/contact" className="hover:text-slate-400 transition-colors">Support</Link>
            <Link href="/about" className="hover:text-slate-400 transition-colors">Corporate</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
