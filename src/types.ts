export type CategoryId =
  | 'prescription'
  | 'otc'
  | 'vitamins'
  | 'personal-care'
  | 'baby-care'
  | 'equipment'
  | 'first-aid'
  | 'healthcare';

export type ProductType = 'OTC / Daily Care' | 'Prescription Only' | 'Equipment & Care';

export type SortOption = 'popular' | 'latest' | 'price-asc' | 'price-desc';

export type PageView = 'home' | 'shop' | 'product';

export type VisualVariant =
  | 'photo'
  | 'thermometer'
  | 'multivitamin'
  | 'face-mask'
  | 'rx-bottle'
  | 'baby-lotion'
  | 'nasal-spray'
  | 'bandage-roll'
  | 'antiseptic-wipes'
  | 'oximeter'
  | 'oral-gel'
  | 'eye-drops';

export interface Category {
  id: CategoryId;
  name: string;
  shortDesc: string;
  iconName:
    | 'FileText'
    | 'Pill'
    | 'Sun'
    | 'Sparkles'
    | 'Baby'
    | 'Stethoscope'
    | 'BriefcaseMedical'
    | 'ShieldPlus';
}

export interface ProductReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  title: string;
  comment: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  categoryLabel: string;
  productType: ProductType;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  isPrescriptionOnly: boolean;
  popularityScore: number;
  dateAdded: string;
  shortDescription: string;
  packSize: string;
  sku: string;
  imageUrl?: string;
  visualVariant: VisualVariant;
  description: string[];
  ingredients: { label: string; value: string }[];
  usageInfo: string[];
  safetyInfo: string[];
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface DemoOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: 'Card (Demo)' | 'Cash on Delivery (Demo)';
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  subtotal: number;
  shippingFee: number;
  total: number;
}

export interface PrescriptionSubmission {
  referenceId: string;
  productName: string;
  patientName: string;
  fileName: string;
  submittedAt: string;
}
