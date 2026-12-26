import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { BRANDS, CATEGORIES, MAX_PRICE, PRODUCT_TYPES } from '../data/catalog';
import { CategoryId, Product, ProductType, SortOption } from '../types';
import { ProductCard } from './ProductCard';

interface ShopPageProps {
  products: Product[];
  wishlistIds: string[];
  searchQuery: string;
  selectedCategory: CategoryId | 'all';
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: CategoryId | 'all') => void;
  onNavigateHome: () => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onRequestPrescription: (product: Product) => void;
}

const ITEMS_PER_PAGE = 6;

export function ShopPage({
  products,
  wishlistIds,
  searchQuery,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
  onNavigateHome,
  onViewProduct,
  onAddToCart,
  onToggleWishlist,
  onRequestPrescription,
}: ShopPageProps) {
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [availability, setAvailability] = useState<'all' | 'in-stock' | 'out-of-stock'>('all');
  const [selectedType, setSelectedType] = useState<ProductType | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset pagination whenever filters/search/sort change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, maxPrice, selectedBrands, availability, selectedType, sortBy]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetAllFilters = () => {
    onSearchChange('');
    onCategoryChange('all');
    setMaxPrice(MAX_PRICE);
    setSelectedBrands([]);
    setAvailability('all');
    setSelectedType('all');
    setSortBy('popular');
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    maxPrice < MAX_PRICE ||
    selectedBrands.length > 0 ||
    availability !== 'all' ||
    selectedType !== 'all';

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (q) {
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q);
        if (!matches) return false;
      }
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (p.price > maxPrice) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (availability === 'in-stock' && !p.inStock) return false;
      if (availability === 'out-of-stock' && p.inStock) return false;
      if (selectedType !== 'all' && p.productType !== selectedType) return false;
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'latest':
        sorted.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
      default:
        sorted.sort((a, b) => b.popularityScore - a.popularityScore);
        break;
    }
    return sorted;
  }, [products, searchQuery, selectedCategory, maxPrice, selectedBrands, availability, selectedType, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const FilterPanel = (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold text-[#1F2937]">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#087D5B] hover:underline"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xs font-semibold text-[#1F2937] mb-3">Product Categories</h3>
        <ul className="space-y-1.5">
          <li>
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`w-full flex items-center justify-between py-1.5 px-2.5 rounded-lg text-sm transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#E6F6F0] text-[#087D5B] font-semibold'
                  : 'text-[#52606D] hover:bg-gray-50 hover:text-[#1F2937]'
              }`}
            >
              <span>All Categories</span>
              <span className="text-xs tabular-nums">{products.length}</span>
            </button>
          </li>
          {CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`w-full flex items-center justify-between py-1.5 px-2.5 rounded-lg text-sm transition-colors text-left ${
                    active
                      ? 'bg-[#E6F6F0] text-[#087D5B] font-semibold'
                      : 'text-[#52606D] hover:bg-gray-50 hover:text-[#1F2937]'
                  }`}
                >
                  <span className="truncate pr-2">{cat.name}</span>
                  <span className="text-xs tabular-nums shrink-0">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Range */}
      <div className="pt-5 border-t border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold text-[#1F2937]">Max Price</h3>
          <span className="text-xs font-semibold text-[#087D5B] tabular-nums">
            Up to ${maxPrice}
          </span>
        </div>
        <input
          type="range"
          min={5}
          max={MAX_PRICE}
          step={1}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Filter by maximum price"
          className="w-full accent-[#087D5B] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#6B7280] mt-1 tabular-nums">
          <span>$5</span>
          <span>${MAX_PRICE}</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 mt-3">
          {[15, 30, MAX_PRICE].map((cap) => (
            <button
              key={cap}
              type="button"
              onClick={() => setMaxPrice(cap)}
              className={`h-8 rounded-md text-xs font-medium border transition-colors tabular-nums ${
                maxPrice === cap
                  ? 'bg-[#E6F6F0] border-[#087D5B] text-[#087D5B]'
                  : 'bg-white border-gray-200 text-[#52606D] hover:border-gray-300'
              }`}
            >
              {cap === MAX_PRICE ? 'Any' : `≤ $${cap}`}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="pt-5 border-t border-gray-100">
        <h3 className="text-xs font-semibold text-[#1F2937] mb-3">Brand (Demo)</h3>
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <label
              key={brand}
              className="flex items-center gap-2.5 text-sm text-[#52606D] cursor-pointer hover:text-[#1F2937]"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="w-4 h-4 rounded border-gray-300 accent-[#087D5B]"
              />
              <span className="truncate">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability Filter */}
      <div className="pt-5 border-t border-gray-100">
        <h3 className="text-xs font-semibold text-[#1F2937] mb-3">Availability</h3>
        <div className="space-y-2">
          {[
            { value: 'all', label: 'All Products' },
            { value: 'in-stock', label: 'In Stock Only' },
            { value: 'out-of-stock', label: 'Out of Stock' },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 text-sm text-[#52606D] cursor-pointer hover:text-[#1F2937]"
            >
              <input
                type="radio"
                name="availability"
                checked={availability === opt.value}
                onChange={() => setAvailability(opt.value as typeof availability)}
                className="w-4 h-4 accent-[#087D5B]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Product Type Filter */}
      <div className="pt-5 border-t border-gray-100">
        <h3 className="text-xs font-semibold text-[#1F2937] mb-3">Product Type</h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedType('all')}
            className={`w-full text-left py-1.5 px-2.5 rounded-lg text-sm transition-colors ${
              selectedType === 'all'
                ? 'bg-[#E6F6F0] text-[#087D5B] font-semibold'
                : 'text-[#52606D] hover:bg-gray-50'
            }`}
          >
            All Types
          </button>
          {PRODUCT_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`w-full text-left py-1.5 px-2.5 rounded-lg text-sm transition-colors ${
                selectedType === type
                  ? 'bg-[#E6F6F0] text-[#087D5B] font-semibold'
                  : 'text-[#52606D] hover:bg-gray-50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <main className="bg-white min-h-screen">
      {/* Top Banner */}
      <section className="bg-[#F2FAF7] border-b border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#52606D] mb-3 flex items-center gap-2">
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-[#087D5B] transition-colors"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#1F2937] font-medium">Shop</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2937] tracking-tight">
                Shop Medicines &amp; Healthcare Products
              </h1>
              <p className="text-sm sm:text-base text-[#52606D] mt-2 max-w-2xl">
                Browse our complete demonstration catalog. Filter by category, brand, price, or
                prescription status.
              </p>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products or brands..."
                aria-label="Search shop catalog"
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-gray-200 text-sm text-[#1F2937] placeholder:text-[#6B7280] focus:outline-none focus:border-[#087D5B] focus:ring-2 focus:ring-[#087D5B]/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28 bg-white rounded-2xl border border-gray-200/80 p-5">
              {FilterPanel}
            </div>
          </aside>

          {/* Product Results Area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-gray-200/80">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-gray-200 text-sm font-medium text-[#1F2937] hover:border-[#087D5B]"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </button>
                <p className="text-sm text-[#52606D]">
                  Showing{' '}
                  <span className="font-semibold text-[#1F2937] tabular-nums">
                    {filteredProducts.length}
                  </span>{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <label htmlFor="sort-select" className="text-xs font-medium text-[#6B7280] whitespace-nowrap">
                  Sort by:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#087D5B]"
                >
                  <option value="popular">Popular</option>
                  <option value="latest">Latest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Grid or Empty State */}
            {paginatedProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlistIds.includes(product.id)}
                      showDescription
                      onViewDetails={onViewProduct}
                      onAddToCart={onAddToCart}
                      onToggleWishlist={onToggleWishlist}
                      onRequestPrescription={onRequestPrescription}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Pagination"
                    className="mt-12 pt-6 border-t border-gray-200/80 flex items-center justify-center gap-2"
                  >
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => {
                        setCurrentPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      aria-label="Previous page"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 text-[#1F2937] hover:border-[#087D5B] hover:text-[#087D5B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => {
                          setCurrentPage(pageNum);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        aria-current={safePage === pageNum ? 'page' : undefined}
                        className={`w-10 h-10 rounded-lg text-sm font-semibold tabular-nums transition-colors ${
                          safePage === pageNum
                            ? 'bg-[#087D5B] text-white'
                            : 'border border-gray-200 text-[#1F2937] hover:border-[#087D5B] hover:text-[#087D5B]'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() => {
                        setCurrentPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      aria-label="Next page"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 text-[#1F2937] hover:border-[#087D5B] hover:text-[#087D5B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </nav>
                )}
              </>
            ) : (
              <div className="py-20 text-center rounded-2xl border border-dashed border-gray-200 bg-[#FAFBFA] px-6">
                <h3 className="font-display text-lg font-semibold text-[#1F2937]">
                  No products matched your filters
                </h3>
                <p className="text-sm text-[#52606D] mt-1.5">
                  Try adjusting your search term, raising the price limit, or clearing active filters.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-5 h-10 px-5 rounded-lg bg-[#087D5B] text-white text-sm font-semibold hover:bg-[#066347] transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Product filters">
          <div className="fixed inset-0 bg-black/40" onClick={() => setMobileFiltersOpen(false)} />
          <div className="relative w-full max-w-xs bg-white h-full overflow-y-auto p-6 z-10 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-200">
              <span className="font-display text-base font-semibold text-[#1F2937]">Filter Catalog</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-8 w-full h-11 rounded-lg bg-[#087D5B] text-white text-sm font-semibold"
            >
              Show {filteredProducts.length} Result(s)
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
