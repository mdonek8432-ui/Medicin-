import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { CategoryId, PageView } from '../types';
import { MediCareLogo } from './Header';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onSelectCategory: (category: CategoryId) => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  return (
    <footer
      id="footer-contact"
      className="bg-[#0F1F1A] text-gray-300 border-t border-emerald-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6F6F0] rounded"
            >
              <MediCareLogo inverted />
            </button>
            <p className="text-sm font-medium text-[#E6F6F0]">
              Your Health, Our Priority
            </p>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              MediCare+ is a modern online pharmacy demonstration storefront presenting quality
              healthcare browsing, transparent product details, and prescription-verification UX.
            </p>
            <p className="text-xs text-gray-400/90 max-w-sm pt-1">
              Demo notice: All products, prices, ratings, and checkout screens are illustrative
              placeholder data. No real medicines or payments are processed.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                {
                  name: 'Facebook',
                  path: 'M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H7v4h3v7h4v-7h3l1-4h-4V9z',
                },
                {
                  name: 'Instagram',
                  path: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.2-1.5a1 1 0 100 2 1 1 0 000-2z',
                },
                {
                  name: 'X',
                  path: 'M4 4l6.5 8.6L4.2 20H7l5-5.6L16.2 20H20l-6.8-9L19.4 4h-2.8l-4.6 5.1L7.8 4H4z',
                },
                {
                  name: 'LinkedIn',
                  path: 'M6 9H3v12h3V9zM4.5 3A1.75 1.75 0 104.5 6.5 1.75 1.75 0 004.5 3zM21 21v-6.5c0-3.2-1.7-4.7-4-4.7-1.8 0-2.7 1-3.1 1.7V9h-3v12h3v-6.2c0-1.6.9-2.5 2.2-2.5s1.9.9 1.9 2.5V21H21z',
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#footer-contact"
                  onClick={(e) => e.preventDefault()}
                  aria-label={`${social.name} (demo link)`}
                  className="w-9 h-9 rounded-lg bg-white/8 text-gray-300 hover:bg-[#087D5B] hover:text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Shop All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'categories')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Categories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'why-choose-us')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'newsletter')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Health Updates
                </button>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Categories</h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-gray-400 hover:text-white transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support & Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Support &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#6EE7B7] shrink-0 mt-0.5" />
                <span>240 Wellness Avenue, Suite 100 (Demo Address)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#6EE7B7] shrink-0" />
                <span className="tabular-nums">+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#6EE7B7] shrink-0" />
                <span>care@medicareplus-demo.example</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#6EE7B7] shrink-0 mt-0.5" />
                <span>Mon–Sat · 8:00 AM – 9:00 PM (Demo Hours)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Payment Methods */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400 text-center sm:text-left">
            © 2026 MediCare+ Demo Storefront. For presentation purposes only — not a live pharmacy.
          </p>

          <div className="flex items-center gap-2" aria-label="Accepted demo payment methods">
            {['VISA', 'Mastercard', 'PayPal', 'COD'].map((method) => (
              <span
                key={method}
                className="px-2.5 py-1 text-[11px] font-semibold tracking-wide rounded bg-white/10 text-gray-200 border border-white/10"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
