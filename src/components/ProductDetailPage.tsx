import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { CategoryId, Product } from '../types';
import { ProductCard } from './ProductCard';
import { ProductVisual } from './ProductVisual';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  wishlistIds: string[];
  onNavigateHome: () => void;
  onNavigateShop: (category?: CategoryId) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
  onRequestPrescription: (product: Product) => void;
}

type DetailTab = 'description' | 'ingredients' | 'usage' | 'safety' | 'reviews';

export function ProductDetailPage({
  product,
  allProducts,
  wishlistIds,
  onNavigateHome,
  onNavigateShop,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onRequestPrescription,
}: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('description');
  const [activeThumb, setActiveThumb] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');

  useEffect(() => {
    setQuantity(1);
    setActiveTab('description');
    setActiveThumb(0);
  }, [product.id]);

  const isWishlisted = wishlistIds.includes(product.id);
  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  // Distinct studio thumbnail framing variants
  const thumbnails = [
    { label: 'Studio front', style: 'scale-100', wrapperBg: 'bg-[#F3F4F2]' },
    { label: 'Detail zoom', style: 'scale-125 object-center', wrapperBg: 'bg-[#F3F4F2]' },
    { label: 'Mint backdrop', style: 'scale-95', wrapperBg: 'bg-[#E6F6F0]' },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const sameA = a.category === product.category ? 1 : 0;
      const sameB = b.category === product.category ? 1 : 0;
      if (sameB !== sameA) return sameB - sameA;
      return b.popularityScore - a.popularityScore;
    })
    .slice(0, 4);

  const tabs: { id: DetailTab; label: string }[] = [
    { id: 'description', label: 'Product Description' },
    { id: 'ingredients', label: 'Ingredients / Composition' },
    { id: 'usage', label: 'Usage Information' },
    { id: 'safety', label: 'Safety Information' },
    { id: 'reviews', label: `Customer Reviews (${product.reviews.length})` },
  ];

  return (
    <main className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#52606D] mb-7 flex flex-wrap items-center gap-2">
          <button type="button" onClick={onNavigateHome} className="hover:text-[#087D5B]">
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={() => onNavigateShop()} className="hover:text-[#087D5B]">
            Shop
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onNavigateShop(product.category)}
            className="hover:text-[#087D5B]"
          >
            {product.categoryLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#1F2937] font-medium truncate">{product.name}</span>
        </nav>

        {/* Two-Column Hero Detail Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Sticky Image Gallery with Zoom */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              onMouseMove={handleMouseMove}
              className={`relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-gray-200/80 cursor-zoom-in ${thumbnails[activeThumb].wrapperBg}`}
            >
              <ProductVisual
                product={product}
                className={thumbnails[activeThumb].wrapperBg}
                zoomStyle={{
                  transformOrigin: zoomOrigin,
                  transform: isZooming
                    ? 'scale(1.85)'
                    : activeThumb === 1
                    ? 'scale(1.28)'
                    : activeThumb === 2
                    ? 'scale(0.95)'
                    : 'scale(1)',
                }}
              />

              <span className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 text-[11px] font-medium bg-white/90 text-[#52606D] px-2.5 py-1.5 rounded-lg shadow-xs">
                <ZoomIn className="w-3.5 h-3.5" />
                Hover to zoom
              </span>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-3 gap-3">
              {thumbnails.map((thumb, idx) => (
                <button
                  key={thumb.label}
                  type="button"
                  onClick={() => setActiveThumb(idx)}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all focus:outline-none ${
                    activeThumb === idx
                      ? 'border-[#087D5B] ring-2 ring-[#087D5B]/15'
                      : 'border-gray-200 hover:border-gray-300'
                  } ${thumb.wrapperBg}`}
                  aria-label={`View ${thumb.label}`}
                >
                  <ProductVisual
                    product={product}
                    className={thumb.wrapperBg}
                    imageClassName={thumb.style}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B7280] mb-2">
                <span className="font-semibold text-[#087D5B]">{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Demo Listing</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2937] leading-tight [text-wrap:balance]">
                {product.name}
              </h1>

              {/* Rating & SKU */}
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#52606D]">
                <span className="inline-flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.round(product.rating)
                          ? 'text-[#F59E0B] fill-[#F59E0B]'
                          : 'text-gray-200 fill-gray-200'
                      }`}
                    />
                  ))}
                  <span className="ml-1 font-semibold text-[#1F2937] tabular-nums">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-[#6B7280] tabular-nums">({product.reviewCount} demo reviews)</span>
                </span>
                <span className="text-xs text-[#6B7280] tabular-nums">SKU: {product.sku}</span>
              </div>
            </div>

            {/* Price & Stock */}
            <div className="py-5 border-y border-gray-200/80 space-y-3">
              <div className="flex items-baseline flex-wrap gap-3">
                <span className="font-display text-3xl font-bold text-[#1F2937] tabular-nums">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-[#6B7280] line-through tabular-nums">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    <span className="text-xs font-semibold text-[#087D5B] tabular-nums">
                      Save ${savings.toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm">
                {product.inStock ? (
                  <span className="inline-flex items-center gap-1.5 text-[#087D5B] font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    In Stock ({product.stockCount} demo units)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#6B7280] font-medium">
                    Currently Out of Stock (Demo)
                  </span>
                )}
                <span aria-hidden="true" className="text-gray-300">·</span>
                <span className="text-[#52606D] text-xs">{product.packSize}</span>
              </div>
            </div>

            {/* Short Description */}
            <p className="text-[15px] text-[#52606D] leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Prescription Gate Notice */}
            {product.isPrescriptionOnly && (
              <div className="rounded-xl bg-[#FEF3C7]/70 border border-[#F59E0B]/30 p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-[#92400E] shrink-0 mt-0.5" />
                <div className="text-xs text-[#92400E] leading-relaxed">
                  <p className="font-semibold mb-0.5">Prescription Verification Required</p>
                  <p>
                    Direct purchase and automatic checkout are disabled for prescription-only
                    products. Request verification to preview the demo review workflow.
                  </p>
                </div>
              </div>
            )}

            {/* Quantity & Primary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              {!product.isPrescriptionOnly && (
                <div className="inline-flex items-center justify-between border border-gray-200 rounded-xl h-12 px-1.5 sm:w-32 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-[#52606D] hover:bg-gray-100"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-semibold text-sm text-[#1F2937] tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stockCount), q + 1))}
                    aria-label="Increase quantity"
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-[#52606D] hover:bg-gray-100"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              )}

              {product.isPrescriptionOnly ? (
                <button
                  type="button"
                  onClick={() => onRequestPrescription(product)}
                  className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#F59E0B] text-[#1F2937] font-semibold text-sm hover:bg-[#D97706] hover:text-white transition-colors"
                >
                  <ShieldAlert className="w-4 h-4" />
                  Verify Prescription
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => onAddToCart(product, quantity)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl font-semibold text-sm transition-colors ${
                    product.inStock
                      ? 'bg-[#087D5B] text-white hover:bg-[#066347]'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              )}

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                className={`inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap ${
                  isWishlisted
                    ? 'border-red-200 bg-red-50 text-red-600'
                    : 'border-gray-200 bg-white text-[#1F2937] hover:border-[#087D5B] hover:text-[#087D5B]'
                }`}
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
                {isWishlisted ? 'Saved' : 'Wishlist'}
              </button>
            </div>

            {/* Subtle Trust Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#52606D]">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F7F9F8]">
                <Truck className="w-4 h-4 text-[#087D5B] shrink-0" />
                <span>Free demo delivery on orders over $45</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F7F9F8]">
                <ShieldCheck className="w-4 h-4 text-[#087D5B] shrink-0" />
                <span>Placeholder data — no real checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Content Section */}
        <section className="mt-16 pt-10 border-t border-gray-200">
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex items-center gap-1 border-b border-gray-200 min-w-max">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'text-[#087D5B] font-semibold'
                        : 'text-[#52606D] hover:text-[#1F2937]'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#087D5B]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="py-8 max-w-3xl">
            {activeTab === 'description' && (
              <div className="space-y-4 text-[15px] text-[#52606D] leading-relaxed">
                {product.description.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div className="space-y-4">
                <p className="text-sm text-[#52606D]">
                  Placeholder composition fields shown for demonstration layout only.
                </p>
                <dl className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden">
                  {product.ingredients.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3.5 text-sm bg-white"
                    >
                      <dt className="font-semibold text-[#1F2937]">{row.label}</dt>
                      <dd className="sm:col-span-2 text-[#52606D]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === 'usage' && (
              <ul className="space-y-3 text-[15px] text-[#52606D] leading-relaxed list-disc pl-5">
                {product.usageInfo.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            )}

            {activeTab === 'safety' && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#F7F8F7] border border-gray-200 p-4 text-xs text-[#52606D]">
                  Safety notice: This storefront contains placeholder demo copy and does not supply
                  dosage instructions, medical advice, or treatment recommendations.
                </div>
                <ul className="space-y-3 text-[15px] text-[#52606D] leading-relaxed list-disc pl-5">
                  {product.safetyInfo.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
                  <div>
                    <p className="font-display text-4xl font-bold text-[#1F2937] tabular-nums">
                      {product.rating.toFixed(1)}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-0.5 tabular-nums">
                      {product.reviewCount} demo ratings
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]"
                        />
                      ))}
                    </div>
                    <p className="text-xs text-[#52606D]">
                      Sample reviews displayed for presentation purposes only.
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {product.reviews.map((review) => (
                    <article key={review.id} className="pb-5 border-b border-gray-100 last:border-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-[#1F2937]">
                            {review.author}
                          </span>
                          <span aria-hidden="true" className="text-gray-300">·</span>
                          <span className="text-xs text-[#6B7280]">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < review.rating
                                  ? 'text-[#F59E0B] fill-[#F59E0B]'
                                  : 'text-gray-200 fill-gray-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <h3 className="text-sm font-semibold text-[#1F2937] mb-1">{review.title}</h3>
                      <p className="text-sm text-[#52606D] leading-relaxed">{review.comment}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-12 pt-12 border-t border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-[#1F2937] tracking-tight">
              Related Products
            </h2>
            <button
              type="button"
              onClick={() => onNavigateShop(product.category)}
              className="text-sm font-semibold text-[#087D5B] hover:underline"
            >
              View category
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                isWishlisted={wishlistIds.includes(rel.id)}
                onViewDetails={onSelectProduct}
                onAddToCart={(p) => onAddToCart(p, 1)}
                onToggleWishlist={onToggleWishlist}
                onRequestPrescription={onRequestPrescription}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
