// ============================================================
// POWERFUL EXCLUSIVE — TypeScript Types
// ============================================================

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  profile?: UserProfile;
  loyalty?: LoyaltyAccount;
}

export type UserRole = "CUSTOMER" | "VIP" | "ULTRA_VIP" | "ADMIN" | "SUPER_ADMIN" | "STAFF";

export type VIPTier = "BRONZE" | "SILVER" | "GOLD" | "PLATINUM" | "DIAMOND" | "OBSIDIAN";

export interface UserProfile {
  vipTier: VIPTier;
  totalSpent: number;
  vipSince?: string;
}

export interface LoyaltyAccount {
  points: number;
  lifetimePoints: number;
  tier: VIPTier;
  nextTierPoints: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  shortDesc?: string;
  sku: string;
  basePrice: number;
  comparePrice?: number;
  currency: string;
  isExclusive: boolean;
  isLimitedEdition: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  averageRating: number;
  reviewCount: number;
  totalSold: number;
  primaryImage?: string;
  images?: ProductImage[];
  variants: ProductVariant[];
  category: Category;
  designer?: Designer;
  collections?: Collection[];
  inWishlist?: boolean;
  tags?: string[];
  materials?: string[];
  careInstructions?: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  size?: string;
  color?: string;
  colorHex?: string;
  price: number;
  comparePrice?: number;
  stock: number;
  image?: string;
  isActive: boolean;
}

export interface ProductImage {
  id: string;
  url: string;
  altText?: string;
  isPrimary: boolean;
  width?: number;
  height?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  children?: Category[];
}

export interface Designer {
  id: string;
  name: string;
  slug: string;
  bio?: string;
  logo?: string;
  coverImage?: string;
  country?: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description?: string;
  coverImage?: string;
  bannerImage?: string;
  isExclusive: boolean;
  products?: Product[];
}

export interface CartItem {
  id: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  price: number;
  totalPrice: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  shippingEstimate: number;
  total: number;
  itemCount: number;
  discount?: Discount;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  taxAmount: number;
  total: number;
  currency: string;
  address: Address;
  payment?: Payment;
  tracking?: OrderTracking;
  createdAt: string;
  estimatedDelivery?: string;
}

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED"
  | "RETURNED";

export interface OrderItem {
  id: string;
  product: { name: string; slug: string };
  variant: { name: string };
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  imageUrl?: string;
}

export interface OrderTracking {
  number: string;
  url: string;
  estimatedDelivery?: string;
}

export interface Address {
  id: string;
  label?: string;
  firstName: string;
  lastName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
  isDefault: boolean;
}

export interface Payment {
  provider: string;
  status: string;
  paidAt?: string;
}

export interface Discount {
  code: string;
  type: "PERCENTAGE" | "FIXED_AMOUNT" | "FREE_SHIPPING";
  value: number;
  discountAmount: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title?: string;
  body?: string;
  images?: string[];
  isVerified: boolean;
  helpfulCount: number;
  createdAt: string;
}

export interface LoyaltyReward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  type: "DISCOUNT" | "FREE_SHIPPING" | "PRODUCT" | "EXPERIENCE";
  isVIPOnly: boolean;
  minTier: VIPTier;
  canRedeem: boolean;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: {
    code: string;
    message: string;
    statusCode: number;
  };
}
