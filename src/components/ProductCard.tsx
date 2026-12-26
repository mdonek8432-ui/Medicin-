import { Heart, ShoppingBag, Star, ShieldAlert } from 'lucide-react';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  showDescription?: boolean;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onRequestPrescription: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  showDescription = false,
  onViewDetails,
  onAddToCart,
  onToggleWishlist,
  onRequestPrescription,
}: ProductCardProps) {
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <article className="group flex flex-col h-full bg-white rounded-xl border border-gray-200/80 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(15,23,42,0.08)]">
      {/* Studio Image Area */}
      <div className="relative aspect-[4/3] w-full bg-[#F3F4F2] overflow-hidden">
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="block w-full h-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#087D5B]"
          aria-label={`View details for ${product.name}`}
        >
          <ProductVisual
            product={product}
            imageClassName="group-hover:scale-[1.03]"
          />
        </button>

        {/* At most 1 quiet corner label */}
        {product.isPrescriptionOnly ? (
          <span className="absolute top-3 left-3 text-[11px] font-semibold tracking-wide bg-white/95 text-[#92400E] px-2.5 py-1 rounded-md shadow-xs">
            Rx Required
          </span>
        ) : !product.inStock ? (
          <span className="absolute top-3 left-3 text-[11px] font-semibold bg-white/95 text-[#52606D] px-2.5 py-1 rounded-md shadow-xs">
            Out of Stock
          </span>
        ) : discountPercent > 0 ? (
          <span className="absolute top-3 left-3 text-[11px] font-semibold bg-[#087D5B] text-white px-2.5 py-1 rounded-md shadow-xs tabular-nums">
            Save {discountPercent}%
          </span>
        ) : null}

        {/* Wishlist toggle button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087D5B] ${
            isWishlisted
              ? 'bg-white text-[#DC2626] shadow-sm'
              : 'bg-white/90 text-[#52606D] hover:bg-white hover:text-[#1F2937] shadow-xs'
          }`}
        >
          <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} strokeWidth={1.8} />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Quiet unboxed metadata */}
        <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mb-1.5">
          <span className="truncate">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">Demo</span>
        </div>

        {/* Title */}
        <h3 className="font-display text-[15px] sm:text-base font-semibold text-[#1F2937] leading-snug mb-1.5">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="text-left hover:text-[#087D5B] transition-colors focus:outline-none focus-visible:underline"
          >
            {product.name}
          </button>
        </h3>

        {showDescription && (
          <p className="text-[13px] text-[#52606D] leading-relaxed line-clamp-2 mb-3">
            {product.shortDescription}
          </p>
        )}

        {/* Rating line */}
        <div className="flex items-center gap-1.5 text-xs text-[#52606D] mb-4">
          <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B] shrink-0" />
          <span className="font-semibold text-[#1F2937] tabular-nums">{product.rating.toFixed(1)}</span>
          <span className="text-[#6B7280] tabular-nums">({product.reviewCount})</span>
        </div>

        {/* Price baseline + Actions pinned to bottom */}
        <div className="mt-auto pt-3 border-t border-gray-100">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="font-display text-lg font-bold text-[#1F2937] tabular-nums">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#6B7280] line-through tabular-nums">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {product.isPrescriptionOnly ? (
              <button
                type="button"
                onClick={() => onRequestPrescription(product)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg bg-[#FEF3C7] text-[#92400E] hover:bg-[#FDE68A] text-xs font-semibold transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                Verify Rx
              </button>
            ) : (
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => onAddToCart(product)}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087D5B] ${
                  product.inStock
                    ? 'bg-[#087D5B] text-white hover:bg-[#066347]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                {product.inStock ? 'Add to Cart' : 'Unavailable'}
              </button>
            )}

            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="h-10 px-3 rounded-lg border border-gray-200 text-xs font-medium text-[#1F2937] hover:border-[#087D5B] hover:text-[#087D5B] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087D5B]"
            >
              Details
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
