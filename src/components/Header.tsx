import { useEffect, useRef, useState } from 'react';
import {
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { PageView, Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface HeaderProps {
  currentPage: PageView;
  searchQuery: string;
  cartCount: number;
  wishlistCount: number;
  allProducts: Product[];
  onNavigate: (page: PageView, sectionId?: string) => void;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onSelectProduct: (product: Product) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
}

export function MediCareLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="28"
          height="28"
          rx="8"
          fill={inverted ? '#FFFFFF' : '#087D5B'}
        />
        <path
          d="M14 7.5V20.5M7.5 14H20.5"
          stroke={inverted ? '#087D5B' : '#FFFFFF'}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-[19px] font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#1F2937]'
        }`}
      >
        MediCare<span className={inverted ? 'text-[#FCD34D]' : 'text-[#087D5B]'}>+</span>
      </span>
    </span>
  );
}

export function Header({
  currentPage,
  searchQuery,
  cartCount,
  wishlistCount,
  allProducts,
  onNavigate,
  onSearchChange,
  onSearchSubmit,
  onSelectProduct,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
}: HeaderProps) {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const suggestions = searchQuery.trim().length > 0
    ? allProducts
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    setMobileMenuOpen(false);
    onSearchSubmit(searchQuery);
  };

  const navItems: { label: string; page: PageView; sectionId?: string }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Shop', page: 'shop' },
    { label: 'Categories', page: 'home', sectionId: 'categories' },
    { label: 'About Us', page: 'home', sectionId: 'why-choose-us' },
    { label: 'Contact', page: 'home', sectionId: 'footer-contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-gray-200/80">
      {/* Slim Announcement Bar (dismissible) */}
      {showAnnouncement && (
        <div className="bg-[#087D5B] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-xs">
            <p className="truncate font-medium">
              Your Trusted Online Pharmacy – Quality Healthcare Products.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden sm:inline text-white/80">Demo storefront</span>
              <button
                type="button"
                onClick={() => setShowAnnouncement(false)}
                aria-label="Dismiss announcement"
                className="p-1 text-white/80 hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087D5B] rounded-lg"
          aria-label="MediCare+ Home"
        >
          <MediCareLogo />
        </button>

        {/* Primary Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#52606D]"
        >
          {navItems.map((item) => {
            const isActive =
              (item.label === 'Home' && currentPage === 'home') ||
              (item.label === 'Shop' && (currentPage === 'shop' || currentPage === 'product'));
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.page, item.sectionId)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#087D5B] focus:outline-none focus-visible:text-[#087D5B] ${
                  isActive ? 'text-[#087D5B] font-semibold' : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#087D5B] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Search + Account / Wishlist / Cart */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Desktop Search Bar */}
          <div ref={searchWrapRef} className="relative hidden md:block w-52 xl:w-64">
            <form onSubmit={handleFormSubmit} role="search">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search medicines..."
                aria-label="Search medicines and healthcare products"
                className="w-full h-9 pl-9 pr-3 text-sm bg-[#F7F8F7] border border-gray-200 rounded-lg text-[#1F2937] placeholder:text-[#6B7280] focus:outline-none focus:bg-white focus:border-[#087D5B] focus:ring-2 focus:ring-[#087D5B]/15 transition-colors"
              />
            </form>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden z-50">
                {suggestions.length > 0 ? (
                  <ul className="divide-y divide-gray-100">
                    {suggestions.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            onSelectProduct(item);
                          }}
                          className="w-full flex items-center gap-3 p-3 text-left hover:bg-[#F2FAF7] transition-colors"
                        >
                          <div className="w-11 h-11 rounded-md overflow-hidden shrink-0 border border-gray-100">
                            <ProductVisual product={item} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-[#1F2937] truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#6B7280] truncate">
                              {item.categoryLabel} ·{' '}
                              <span className="tabular-nums font-medium text-[#087D5B]">
                                ${item.price.toFixed(2)}
                              </span>
                            </p>
                          </div>
                        </button>
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={handleFormSubmit}
                        className="w-full py-2.5 px-3 text-xs font-semibold text-[#087D5B] bg-[#F2FAF7] hover:bg-[#E6F6F0] transition-colors text-center"
                      >
                        View all results for &ldquo;{searchQuery}&rdquo;
                      </button>
                    </li>
                  </ul>
                ) : (
                  <div className="p-4 text-center text-xs text-[#6B7280]">
                    No products matched &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Open demo account"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#1F2937] hover:bg-[#F2FAF7] hover:text-[#087D5B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087D5B]"
          >
            <User className="w-[19px] h-[19px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            className="relative w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#1F2937] hover:bg-[#F2FAF7] hover:text-[#087D5B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087D5B]"
          >
            <Heart className="w-[19px] h-[19px]" strokeWidth={1.8} />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F59E0B] text-[#1F2937] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="relative w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#1F2937] hover:bg-[#F2FAF7] hover:text-[#087D5B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087D5B]"
          >
            <ShoppingCart className="w-[19px] h-[19px]" strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#087D5B] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#1F2937] hover:bg-[#F2FAF7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087D5B]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation + Search */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-4 shadow-lg">
          <form onSubmit={handleFormSubmit} role="search" className="relative md:hidden">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search medicines & essentials..."
              aria-label="Search medicines"
              className="w-full h-11 pl-10 pr-4 text-sm bg-[#F7F8F7] border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#087D5B]"
            />
          </form>

          <nav className="flex flex-col divide-y divide-gray-100">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.page, item.sectionId);
                }}
                className="py-3 text-left text-sm font-medium text-[#1F2937] hover:text-[#087D5B] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
