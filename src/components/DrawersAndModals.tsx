import { useState } from 'react';
import {
  CheckCircle2,
  FileCheck2,
  Heart,
  Minus,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  CartItem,
  DemoOrder,
  PrescriptionSubmission,
  Product,
} from '../types';
import { ProductVisual } from './ProductVisual';

const FREE_DELIVERY_THRESHOLD = 45;
const STANDARD_SHIPPING = 4.99;

/* -------------------------------------------------------------------------- */
/*                                 Cart Drawer                                */
/* -------------------------------------------------------------------------- */

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onPlaceDemoOrder: (order: Omit<DemoOrder, 'orderNumber' | 'createdAt'>) => DemoOrder;
  onBrowseShop: () => void;
}

export function CartDrawer({
  open,
  items,
  products,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceDemoOrder,
  onBrowseShop,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<DemoOrder['paymentMethod']>('Card (Demo)');
  const [formError, setFormError] = useState('');

  if (!open) return null;

  const detailedItems = items
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((entry): entry is { productId: string; quantity: number; product: Product } => entry !== null);

  const subtotal = detailedItems.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const shippingFee = detailedItems.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const total = subtotal + shippingFee;
  const amountToFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleClose = () => {
    setStep('cart');
    setFormError('');
    onClose();
  };

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setFormError('Please complete all demo delivery fields.');
      return;
    }
    setFormError('');
    const created = onPlaceDemoOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
      items: detailedItems.map((entry) => ({
        productId: entry.productId,
        name: entry.product.name,
        price: entry.product.price,
        quantity: entry.quantity,
      })),
      subtotal,
      shippingFee,
      total,
    });
    setConfirmedOrder(created);
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-[1px]" onClick={handleClose} />
      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#1F2937]">
              {step === 'cart' && 'Shopping Cart'}
              {step === 'checkout' && 'Demo Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
            <p className="text-xs text-[#6B7280]">
              {step === 'cart' && `${detailedItems.reduce((n, i) => n + i.quantity, 0)} item(s) · Demo store`}
              {step === 'checkout' && 'Placeholder flow — no real payment is charged'}
              {step === 'confirmed' && 'Sample confirmation receipt'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#52606D] hover:bg-gray-100 hover:text-[#1F2937] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="py-6 text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#E6F6F0] text-[#087D5B] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1F2937]">
                  Order {confirmedOrder.orderNumber} Confirmed
                </h3>
                <p className="text-sm text-[#52606D] mt-1">
                  Thank you, {confirmedOrder.customerName}. This is a simulated demo order — no
                  medicine will be shipped and no payment was collected.
                </p>
              </div>
              <div className="text-left bg-[#F7F8F7] rounded-xl p-4 space-y-2.5 text-sm border border-gray-200/70">
                <div className="flex justify-between text-xs text-[#6B7280]">
                  <span>Payment Method</span>
                  <span className="font-medium text-[#1F2937]">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between text-xs text-[#6B7280]">
                  <span>Delivery Address</span>
                  <span className="font-medium text-[#1F2937] text-right max-w-[190px]">
                    {confirmedOrder.address}, {confirmedOrder.postalCode}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-2.5 flex justify-between font-semibold text-[#1F2937]">
                  <span>Total (Demo)</span>
                  <span className="tabular-nums">${confirmedOrder.total.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full h-11 rounded-lg bg-[#087D5B] text-white font-semibold text-sm hover:bg-[#066347] transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="demo-checkout-form" onSubmit={handleSubmitCheckout} className="space-y-4">
              <div className="rounded-lg bg-[#FEF3C7]/70 px-3.5 py-2.5 text-xs text-[#92400E]">
                Demo checkout only. Do not enter real credit card details.
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full h-10 px-3 text-sm rounded-lg border border-gray-200 focus:outline-none focus:border-[#087D5B] focus:ring-2 focus:ring-[#087D5B]/15"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 555 014 8920"
                  className="w-full h-10 px-3 text-sm rounded-lg border border-gray-200 focus:outline-none focus:border-[#087D5B] focus:ring-2 focus:ring-[#087D5B]/15"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">Street Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="742 Oak Street, Apt 4B"
                  className="w-full h-10 px-3 text-sm rounded-lg border border-gray-200 focus:outline-none focus:border-[#087D5B] focus:ring-2 focus:ring-[#087D5B]/15"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">Postal Code</label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10012"
                  className="w-full h-10 px-3 text-sm rounded-lg border border-gray-200 focus:outline-none focus:border-[#087D5B] focus:ring-2 focus:ring-[#087D5B]/15"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#1F2937] mb-1.5">
                  Demo Payment Option
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['Card (Demo)', 'Cash on Delivery (Demo)'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setPaymentMethod(option)}
                      className={`h-11 px-3 rounded-lg text-xs font-medium border transition-colors ${
                        paymentMethod === option
                          ? 'bg-[#E6F6F0] border-[#087D5B] text-[#087D5B]'
                          : 'bg-white border-gray-200 text-[#52606D] hover:border-gray-300'
                      }`}
                    >
                      {option.replace(' (Demo)', '')}
                    </button>
                  ))}
                </div>
              </div>

              {formError && <p className="text-xs font-medium text-red-600">{formError}</p>}
            </form>
          ) : detailedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F2FAF7] text-[#087D5B] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-display text-base font-semibold text-[#1F2937]">
                Your cart is empty
              </h3>
              <p className="text-sm text-[#6B7280] mt-1 max-w-[240px]">
                Add everyday healthcare essentials and demo products to preview the cart experience.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onBrowseShop();
                }}
                className="mt-5 h-10 px-5 rounded-lg bg-[#087D5B] text-white text-sm font-semibold hover:bg-[#066347] transition-colors"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Free shipping note */}
              <div className="rounded-lg bg-[#F2FAF7] px-3.5 py-2.5 text-xs text-[#066347]">
                {amountToFree > 0 ? (
                  <>
                    Add <span className="font-semibold tabular-nums">${amountToFree.toFixed(2)}</span> more for free demo delivery.
                  </>
                ) : (
                  <span className="font-semibold">You have unlocked free demo delivery.</span>
                )}
                <div className="mt-1.5 h-1.5 rounded-full bg-[#D1EAE0] overflow-hidden">
                  <div
                    className="h-full bg-[#087D5B] transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%` }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-gray-100">
                {detailedItems.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 flex gap-3.5">
                    <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-100 bg-[#F3F4F2]">
                      <ProductVisual product={product} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#1F2937] leading-snug line-clamp-1">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#6B7280] hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#6B7280] mt-0.5">{product.brand}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-gray-200 rounded-lg">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#52606D] hover:bg-gray-50"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#52606D] hover:bg-gray-50"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-display text-sm font-bold text-[#1F2937] tabular-nums">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {detailedItems.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-4 border-t border-gray-200 bg-[#FAFBFA] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#52606D]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#1F2937]">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#52606D]">
                <span>Demo Delivery</span>
                <span className="tabular-nums font-medium text-[#1F2937]">
                  {shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 font-display font-bold text-[#1F2937]">
                <span>Total</span>
                <span className="tabular-nums text-base">${total.toFixed(2)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-11 rounded-lg bg-[#087D5B] text-white text-sm font-semibold hover:bg-[#066347] transition-colors"
              >
                Proceed to Demo Checkout
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="h-11 px-4 rounded-lg border border-gray-200 text-sm font-medium text-[#1F2937] hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="demo-checkout-form"
                  className="flex-1 h-11 rounded-lg bg-[#087D5B] text-white text-sm font-semibold hover:bg-[#066347] transition-colors"
                >
                  Place Demo Order
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Wishlist Drawer                              */
/* -------------------------------------------------------------------------- */

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onRequestPrescription: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  products,
  onClose,
  onRemove,
  onAddToCart,
  onRequestPrescription,
  onViewDetails,
}: WishlistDrawerProps) {
  if (!open) return null;
  const saved = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Wishlist">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-[1px]" onClick={onClose} />
      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#1F2937]">Saved Wishlist</h2>
            <p className="text-xs text-[#6B7280] tabular-nums">{saved.length} saved product(s)</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#52606D] hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {saved.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F2FAF7] text-[#087D5B] flex items-center justify-center mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-display text-base font-semibold text-[#1F2937]">
                No saved items yet
              </h3>
              <p className="text-sm text-[#6B7280] mt-1 max-w-[240px]">
                Tap the heart icon on any product to keep it handy for later.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {saved.map((product) => (
                <li key={product.id} className="py-4 flex gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewDetails(product);
                    }}
                    className="w-20 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-100 bg-[#F3F4F2]"
                  >
                    <ProductVisual product={product} />
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onViewDetails(product);
                        }}
                        className="text-sm font-semibold text-[#1F2937] hover:text-[#087D5B] text-left line-clamp-1"
                      >
                        {product.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="p-1 text-[#6B7280] hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-[#087D5B] tabular-nums mt-0.5">
                      ${product.price.toFixed(2)}
                    </p>
                    <div className="mt-2.5">
                      {product.isPrescriptionOnly ? (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onRequestPrescription(product);
                          }}
                          className="h-8 px-3 rounded-md bg-[#FEF3C7] text-[#92400E] text-xs font-semibold hover:bg-[#FDE68A] transition-colors"
                        >
                          Verify Rx Required
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => onAddToCart(product)}
                          className={`h-8 px-3 rounded-md text-xs font-semibold transition-colors ${
                            product.inStock
                              ? 'bg-[#087D5B] text-white hover:bg-[#066347]'
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          {product.inStock ? 'Move to Cart' : 'Out of Stock'}
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                     Prescription Verification Demo Modal                   */
/* -------------------------------------------------------------------------- */

interface PrescriptionModalProps {
  product: Product | null;
  onClose: () => void;
  onSubmitted: (submission: PrescriptionSubmission) => void;
}

export function PrescriptionModal({ product, onClose, onSubmitted }: PrescriptionModalProps) {
  const [patientName, setPatientName] = useState('');
  const [fileName, setFileName] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState('');

  if (!product) return null;

  const handleClose = () => {
    setSubmittedRef(null);
    setError('');
    setPatientName('');
    setFileName('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setError('Please enter a sample name to preview this verification flow.');
      return;
    }
    const refId = `RX-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
    onSubmitted({
      referenceId: refId,
      productName: product.name,
      patientName: patientName.trim(),
      fileName: fileName || 'sample-prescription-demo.pdf',
      submittedAt: new Date().toLocaleDateString(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/45 backdrop-blur-[1px]" onClick={handleClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-10">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#92400E]">
            <ShieldAlert className="w-5 h-5" />
            <h2 className="font-display text-base font-semibold text-[#1F2937]">
              Prescription Verification Required
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#52606D] hover:bg-gray-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {submittedRef ? (
            <div className="text-center space-y-4 py-2">
              <div className="w-12 h-12 rounded-full bg-[#E6F6F0] text-[#087D5B] mx-auto flex items-center justify-center">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#1F2937]">
                Demo Verification Logged
              </h3>
              <p className="text-sm text-[#52606D]">
                Reference <span className="font-semibold text-[#1F2937] tabular-nums">{submittedRef}</span>{' '}
                created for <span className="font-medium text-[#1F2937]">{product.name}</span>. No
                actual prescription was transmitted and direct checkout remains disabled.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="w-full h-10 rounded-lg bg-[#087D5B] text-white text-sm font-semibold hover:bg-[#066347]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="rounded-lg bg-[#FEF3C7]/70 p-3.5 text-xs text-[#92400E] leading-relaxed">
                <strong>{product.name}</strong> is marked as prescription-only. Direct purchase
                and automatic checkout are disabled. Use this form to preview the pharmacist review
                step (demo only — do not upload real medical documents).
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                  Patient Name (Demo)
                </label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Sample Patient"
                  className="w-full h-10 px-3 text-sm rounded-lg border border-gray-200 focus:outline-none focus:border-[#087D5B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                  Mock Prescription Document
                </label>
                <label className="flex items-center justify-center gap-2 h-20 rounded-xl border border-dashed border-gray-300 bg-[#F7F8F7] hover:border-[#087D5B] cursor-pointer text-xs text-[#52606D] transition-colors px-4 text-center">
                  <Upload className="w-4 h-4 text-[#087D5B] shrink-0" />
                  <span className="truncate">
                    {fileName || 'Select a sample filename (optional demo)'}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                  />
                </label>
              </div>

              {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleClose}
                  className="h-10 px-4 rounded-lg border border-gray-200 text-sm font-medium text-[#1F2937] hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-10 rounded-lg bg-[#087D5B] text-white text-sm font-semibold hover:bg-[#066347] transition-colors"
                >
                  Submit Demo Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Demo Account Modal                             */
/* -------------------------------------------------------------------------- */

interface AccountModalProps {
  open: boolean;
  orders: DemoOrder[];
  prescriptions: PrescriptionSubmission[];
  wishlistCount: number;
  cartCount: number;
  onClose: () => void;
}

export function AccountModal({
  open,
  orders,
  prescriptions,
  wishlistCount,
  cartCount,
  onClose,
}: AccountModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/45 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-10">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-[#1F2937]">Demo Account</h2>
            <p className="text-xs text-[#6B7280]">Guest presentation session</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#52606D] hover:bg-gray-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-[#F2FAF7] p-3">
              <p className="font-display text-xl font-bold text-[#087D5B] tabular-nums">{orders.length}</p>
              <p className="text-[11px] text-[#52606D] mt-0.5">Demo Orders</p>
            </div>
            <div className="rounded-xl bg-[#F7F8F7] p-3">
              <p className="font-display text-xl font-bold text-[#1F2937] tabular-nums">{wishlistCount}</p>
              <p className="text-[11px] text-[#52606D] mt-0.5">Saved Items</p>
            </div>
            <div className="rounded-xl bg-[#F7F8F7] p-3">
              <p className="font-display text-xl font-bold text-[#1F2937] tabular-nums">{cartCount}</p>
              <p className="text-[11px] text-[#52606D] mt-0.5">In Cart</p>
            </div>
          </div>

          {orders.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-[#1F2937] mb-2">Recent Demo Orders</h3>
              <ul className="space-y-2 max-h-36 overflow-y-auto">
                {orders.map((order) => (
                  <li
                    key={order.orderNumber}
                    className="flex items-center justify-between text-xs p-2.5 rounded-lg border border-gray-200/80"
                  >
                    <div>
                      <p className="font-semibold text-[#1F2937] tabular-nums">{order.orderNumber}</p>
                      <p className="text-[#6B7280]">{order.items.length} item(s) · {order.createdAt}</p>
                    </div>
                    <span className="font-semibold text-[#087D5B] tabular-nums">
                      ${order.total.toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {prescriptions.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-[#1F2937] mb-2">Rx Verification Requests</h3>
              <ul className="space-y-2 max-h-32 overflow-y-auto">
                {prescriptions.map((rx) => (
                  <li
                    key={rx.referenceId}
                    className="text-xs p-2.5 rounded-lg bg-[#FEF3C7]/45 border border-[#F59E0B]/25"
                  >
                    <p className="font-semibold text-[#92400E] tabular-nums">{rx.referenceId}</p>
                    <p className="text-[#52606D]">{rx.productName} · Pending Demo Review</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-xs text-[#6B7280] leading-relaxed">
            This account panel stores demo session state locally in your browser. No real account
            credentials, payments, or medical records are collected.
          </p>
        </div>
      </div>
    </div>
  );
}
