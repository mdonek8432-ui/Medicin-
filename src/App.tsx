import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from './data/catalog';
import {
  CartItem,
  CategoryId,
  DemoOrder,
  PageView,
  PrescriptionSubmission,
  Product,
} from './types';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ShopPage } from './components/ShopPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { Footer } from './components/Footer';
import {
  AccountModal,
  CartDrawer,
  PrescriptionModal,
  WishlistDrawer,
} from './components/DrawersAndModals';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => readStorage('medicare_cart', []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage('medicare_wishlist', [])
  );
  const [demoOrders, setDemoOrders] = useState<DemoOrder[]>(() =>
    readStorage('medicare_orders', [])
  );
  const [rxSubmissions, setRxSubmissions] = useState<PrescriptionSubmission[]>(() =>
    readStorage('medicare_rx', [])
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [rxModalProduct, setRxModalProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('medicare_cart', JSON.stringify(cart));
    } catch {
      /* ignore storage errors */
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem('medicare_wishlist', JSON.stringify(wishlistIds));
    } catch {
      /* ignore storage errors */
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('medicare_orders', JSON.stringify(demoOrders));
    } catch {
      /* ignore storage errors */
    }
  }, [demoOrders]);

  useEffect(() => {
    try {
      window.localStorage.setItem('medicare_rx', JSON.stringify(rxSubmissions));
    } catch {
      /* ignore storage errors */
    }
  }, [rxSubmissions]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigate = (page: PageView, sectionId?: string) => {
    if (sectionId === 'footer-contact') {
      const el = document.getElementById('footer-contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    setCurrentPage(page);
    if (page === 'shop' && !sectionId) {
      setSelectedCategory('all');
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (category: CategoryId) => {
    setSelectedCategory(category);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    setSelectedCategory('all');
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    if (product.isPrescriptionOnly) {
      setRxModalProduct(product);
      return;
    }
    if (!product.inStock) return;

    setCart((prev) => {
      const existing = prev.find((ci) => ci.productId === product.id);
      if (existing) {
        return prev.map((ci) =>
          ci.productId === product.id
            ? { ...ci, quantity: Math.min(product.stockCount, ci.quantity + quantity) }
            : ci
        );
      }
      return [...prev, { productId: product.id, quantity }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((ci) => ci.productId !== productId));
      return;
    }
    const product = PRODUCTS.find((p) => p.id === productId);
    const maxAllowed = product ? product.stockCount : 99;
    setCart((prev) =>
      prev.map((ci) =>
        ci.productId === productId ? { ...ci, quantity: Math.min(maxAllowed, qty) } : ci
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((ci) => ci.productId !== productId));
  };

  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to wishlist`);
      return [...prev, productId];
    });
  };

  const handlePlaceDemoOrder = (
    payload: Omit<DemoOrder, 'orderNumber' | 'createdAt'>
  ): DemoOrder => {
    const order: DemoOrder = {
      ...payload,
      orderNumber: `#MC-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString(),
    };
    setDemoOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  };

  const handlePrescriptionSubmitted = (submission: PrescriptionSubmission) => {
    setRxSubmissions((prev) => [submission, ...prev]);
    showToast(`Demo verification ${submission.referenceId} logged`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2937]">
      <Header
        currentPage={currentPage}
        searchQuery={searchQuery}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        allProducts={PRODUCTS}
        onNavigate={handleNavigate}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onSelectProduct={handleViewProduct}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <div className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            onShopAll={() => handleNavigate('shop')}
            onSelectCategory={handleSelectCategory}
            onViewProduct={handleViewProduct}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onToggleWishlist={handleToggleWishlist}
            onRequestPrescription={(p) => setRxModalProduct(p)}
          />
        )}

        {currentPage === 'shop' && (
          <ShopPage
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onNavigateHome={() => handleNavigate('home')}
            onViewProduct={handleViewProduct}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onToggleWishlist={handleToggleWishlist}
            onRequestPrescription={(p) => setRxModalProduct(p)}
          />
        )}

        {currentPage === 'product' && (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={PRODUCTS}
            wishlistIds={wishlistIds}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={(cat) => {
              setSelectedCategory(cat ?? 'all');
              setCurrentPage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectProduct={handleViewProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            onRequestPrescription={(p) => setRxModalProduct(p)}
          />
        )}
      </div>

      <Footer onNavigate={handleNavigate} onSelectCategory={handleSelectCategory} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        products={PRODUCTS}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceDemoOrder={handlePlaceDemoOrder}
        onBrowseShop={() => handleNavigate('shop')}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        products={PRODUCTS}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onRequestPrescription={(p) => setRxModalProduct(p)}
        onViewDetails={handleViewProduct}
      />

      <PrescriptionModal
        product={rxModalProduct}
        onClose={() => setRxModalProduct(null)}
        onSubmitted={handlePrescriptionSubmitted}
      />

      <AccountModal
        open={accountOpen}
        orders={demoOrders}
        prescriptions={rxSubmissions}
        wishlistCount={wishlistIds.length}
        cartCount={cartCount}
        onClose={() => setAccountOpen(false)}
      />

      {/* Non-blocking feedback toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 bg-[#0F1F1A] text-white text-sm font-medium px-4 py-3 rounded-xl shadow-xl border border-emerald-900/60"
        >
          <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
