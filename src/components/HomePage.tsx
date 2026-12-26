import { useState } from 'react';
import {
  ArrowRight,
  Baby,
  BriefcaseMedical,
  CheckCircle2,
  FileText,
  Headset,
  Lock,
  Pill,
  ShieldCheck,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  Sun,
  Truck,
} from 'lucide-react';
import { CATEGORIES, HERO_IMAGE_URL } from '../data/catalog';
import { Category, CategoryId, Product } from '../types';
import { ProductCard } from './ProductCard';

interface HomePageProps {
  products: Product[];
  wishlistIds: string[];
  onShopAll: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onRequestPrescription: (product: Product) => void;
}

const CATEGORY_ICONS: Record<Category['iconName'], React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  FileText,
  Pill,
  Sun,
  Sparkles,
  Baby,
  Stethoscope,
  BriefcaseMedical,
  ShieldPlus,
};

export function HomePage({
  products,
  wishlistIds,
  onShopAll,
  onSelectCategory,
  onViewProduct,
  onAddToCart,
  onToggleWishlist,
  onRequestPrescription,
}: HomePageProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);

  const scrollToCategories = () => {
    const el = document.getElementById('categories');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribed(true);
    setEmail('');
  };

  const trustPillars = [
    {
      icon: ShieldCheck,
      title: 'Genuine Products',
      description:
        'Demo quality standard highlighting authentic sourcing, clear batch labeling, and curated healthcare essentials.',
    },
    {
      icon: Lock,
      title: 'Secure Ordering',
      description:
        'Thoughtfully designed checkout and prescription-verification safeguards protecting sensitive user workflows.',
    },
    {
      icon: Truck,
      title: 'Reliable Delivery',
      description:
        'Predictable order summaries, free-delivery threshold tracking, and doorstep convenience for everyday care.',
    },
    {
      icon: Headset,
      title: 'Professional Support',
      description:
        'Accessible guidance pathways and clear safety notices encouraging consultation with licensed professionals.',
    },
  ];

  return (
    <main className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F2FAF7] via-white to-[#F7F9F8] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
              <p className="text-xs font-semibold tracking-wide text-[#087D5B] mb-4">
                MediCare+ · Your Health, Our Priority
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold text-[#1F2937] leading-[1.1] tracking-tight [text-wrap:balance]">
                Your Health, Just One Click Away.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#52606D] leading-relaxed max-w-xl">
                Discover quality medicines, healthcare essentials, and wellness products delivered
                to your doorstep.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onShopAll}
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#087D5B] text-white text-sm font-semibold hover:bg-[#066347] transition-colors shadow-[0_8px_20px_-8px_rgba(8,125,91,0.55)] whitespace-nowrap"
                >
                  Shop Medicines
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={scrollToCategories}
                  className="inline-flex items-center justify-center h-12 px-7 rounded-xl bg-white border border-gray-200 text-[#1F2937] text-sm font-semibold hover:border-[#087D5B] hover:text-[#087D5B] transition-colors whitespace-nowrap"
                >
                  Explore Categories
                </button>
              </div>

              <div className="mt-10 pt-6 border-t border-gray-200/80 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <p className="font-display text-2xl font-bold text-[#1F2937] tabular-nums">16+</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">Demo Products</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#1F2937] tabular-nums">8</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">Care Categories</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#087D5B] tabular-nums">Rx</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">Verification Gate</p>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-0 rounded-2xl overflow-hidden bg-[#E6F6F0] border border-gray-200/70 shadow-[0_20px_50px_-24px_rgba(8,125,91,0.28)]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE_URL}
                    alt="Modern MediCare+ pharmacy counter with emerald and white wellness packaging"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#E6F6F0] to-[#CBE8DC] p-10 text-center">
                    <ShieldPlus className="w-16 h-16 text-[#087D5B] mb-4" strokeWidth={1.4} />
                    <p className="font-display text-xl font-semibold text-[#1F2937]">
                      MediCare+ Online Pharmacy
                    </p>
                    <p className="text-sm text-[#52606D] mt-1">Your Health, Our Priority</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories Section */}
      <section id="categories" className="scroll-mt-24 py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight">
                Shop by Category
              </h2>
              <p className="text-sm sm:text-base text-[#52606D] mt-1.5">
                Browse thoughtfully organized healthcare departments for daily needs.
              </p>
            </div>
            <button
              type="button"
              onClick={onShopAll}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087D5B] hover:text-[#066347] whitespace-nowrap self-start sm:self-auto"
            >
              View all products
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.iconName];
              const count = products.filter((p) => p.category === category.id).length;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className="group text-left p-5 rounded-xl bg-[#F7F9F8] hover:bg-[#E6F6F0] border border-gray-200/70 hover:border-[#087D5B]/30 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087D5B]"
                >
                  <div className="w-11 h-11 rounded-xl bg-white text-[#087D5B] flex items-center justify-center shadow-xs group-hover:bg-[#087D5B] group-hover:text-white transition-colors duration-200 mb-4">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-[#1F2937] leading-snug">
                    {category.name}
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-1 line-clamp-1">{category.shortDesc}</p>
                  <p className="text-xs font-medium text-[#087D5B] mt-3 tabular-nums">
                    {count} {count === 1 ? 'item' : 'items'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Products Section (8 Demo Products) */}
      <section className="py-16 lg:py-20 bg-[#F7F8F7] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#087D5B] mb-1.5">
                Featured Demo Catalog
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight">
                Featured Healthcare Products
              </h2>
              <p className="text-sm text-[#52606D] mt-1.5">
                All product listings, prices, and ratings shown below are demo placeholder content.
              </p>
            </div>
            <button
              type="button"
              onClick={onShopAll}
              className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-white border border-gray-200 text-sm font-semibold text-[#1F2937] hover:border-[#087D5B] hover:text-[#087D5B] transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              Browse Full Shop
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onViewDetails={onViewProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onRequestPrescription={onRequestPrescription}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section id="why-choose-us" className="scroll-mt-24 py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight [text-wrap:balance]">
              Why Choose MediCare+
            </h2>
            <p className="text-sm sm:text-base text-[#52606D] mt-2 leading-relaxed">
              Built around clarity, pharmacy compliance patterns, and effortless everyday ordering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustPillars.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="p-6 rounded-xl bg-white border border-gray-200/80 flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E6F6F0] text-[#087D5B] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-base font-semibold text-[#1F2937] mb-2">
                  {title}
                </h3>
                <p className="text-sm text-[#52606D] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Promotional Banner */}
      <section className="py-6 sm:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden bg-[#087D5B] text-white px-7 py-12 sm:px-12 sm:py-16">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-[#FCD34D] mb-2">
                  Everyday Care Collection
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight [text-wrap:balance]">
                  Take Care of Your Health Today.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#E6F6F0]/90 leading-relaxed">
                  Explore vitamins, home monitoring equipment, first aid kits, and personal hygiene
                  essentials in our organized demo catalog.
                </p>
              </div>
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={onShopAll}
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-white text-[#087D5B] text-sm font-semibold hover:bg-[#E6F6F0] transition-colors whitespace-nowrap"
                >
                  Explore Products
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            {/* Subtle geometric background accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-24 w-72 h-72 rounded-full bg-white/8"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-24 -top-16 w-40 h-40 rounded-full bg-[#F59E0B]/15"
            />
          </div>
        </div>
      </section>

      {/* 6. Newsletter Section */}
      <section id="newsletter" className="scroll-mt-24 py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#F2FAF7] border border-[#CFE8DD] px-6 py-10 sm:px-12 sm:py-14 text-center max-w-4xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight [text-wrap:balance]">
              Stay Updated With Healthcare Tips &amp; Offers.
            </h2>
            <p className="text-sm sm:text-base text-[#52606D] mt-2.5 max-w-lg mx-auto">
              Join the MediCare+ demo newsletter list to preview seasonal wellness updates and
              featured product highlights.
            </p>

            {subscribed ? (
              <div className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#087D5B]/25 text-sm font-medium text-[#087D5B]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Subscribed in demo mode — thank you for joining MediCare+.</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md mx-auto"
                noValidate
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 h-12 px-4 rounded-xl bg-white border border-gray-200 text-sm text-[#1F2937] placeholder:text-[#6B7280] focus:outline-none focus:border-[#087D5B] focus:ring-2 focus:ring-[#087D5B]/15"
                />
                <button
                  type="submit"
                  className="h-12 px-6 rounded-xl bg-[#087D5B] text-white text-sm font-semibold hover:bg-[#066347] transition-colors whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}

            {newsletterError && (
              <p className="mt-3 text-xs font-medium text-red-600">{newsletterError}</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
