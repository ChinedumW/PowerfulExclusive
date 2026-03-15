"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { MOCK_PRODUCTS, formatCurrency } from "@/lib/mockData";

// Mock cart data
const MOCK_CART_ITEMS = [
  {
    id: "item-1",
    product: MOCK_PRODUCTS[0],
    variant: MOCK_PRODUCTS[0].variants[1],
    quantity: 1,
    price: MOCK_PRODUCTS[0].basePrice,
  },
  {
    id: "item-2",
    product: MOCK_PRODUCTS[3],
    variant: MOCK_PRODUCTS[3].variants[1],
    quantity: 1,
    price: MOCK_PRODUCTS[3].basePrice,
  },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState(MOCK_CART_ITEMS);
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; amount: number } | null>(null);
  const [discountError, setDiscountError] = useState("");

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = subtotal >= 150000 ? 0 : 5000;
  const discountAmount = appliedDiscount?.amount || 0;
  const total = subtotal + shippingCost - discountAmount;

  const updateQuantity = (itemId: string, newQty: number) => {
    if (newQty === 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== itemId));
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, quantity: newQty } : item
        )
      );
    }
  };

  const applyDiscount = () => {
    if (discountCode.toUpperCase() === "WELCOME10") {
      setAppliedDiscount({ code: "WELCOME10", amount: Math.round(subtotal * 0.1) });
      setDiscountError("");
    } else if (discountCode.toUpperCase() === "VIPGOLD20") {
      setAppliedDiscount({ code: "VIPGOLD20", amount: Math.round(subtotal * 0.2) });
      setDiscountError("");
    } else {
      setDiscountError("Invalid or expired discount code");
      setAppliedDiscount(null);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <AnnouncementBar />
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="text-6xl mb-6">🛍️</div>
          <h1 className="font-display text-3xl font-bold text-[#0A0A0A] mb-4">
            Your Cart is Empty
          </h1>
          <p className="text-gray-500 mb-8">
            Discover our curated luxury collections and find something extraordinary.
          </p>
          <Link
            href="/products"
            className="inline-block bg-[#0A0A0A] text-white px-10 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
        <h1 className="font-display text-3xl font-bold text-[#0A0A0A] mb-8">
          Shopping Cart ({cartItems.length} {cartItems.length === 1 ? "item" : "items"})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 sm:gap-6 pb-6 border-b border-gray-100"
              >
                {/* Product Image */}
                <Link href={`/products/${item.product.slug}`} className="flex-shrink-0">
                  <div
                    className="w-24 h-32 sm:w-32 sm:h-40 bg-[#F8F6F0] bg-cover bg-center"
                    style={{
                      backgroundImage: `url('${item.product.primaryImage}')`,
                    }}
                  />
                </Link>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {item.product.designer && (
                        <p className="text-[10px] text-[#C9A84C] uppercase tracking-[0.2em] mb-0.5">
                          {item.product.designer.name}
                        </p>
                      )}
                      <Link href={`/products/${item.product.slug}`}>
                        <h3 className="text-sm font-medium text-[#0A0A0A] hover:text-gray-600 transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-gray-400 mt-1">
                        {item.variant.size && `Size: ${item.variant.size}`}
                        {item.variant.size && item.variant.color && " / "}
                        {item.variant.color && `Color: ${item.variant.color}`}
                      </p>
                    </div>
                    <button
                      onClick={() => updateQuantity(item.id, 0)}
                      className="text-gray-300 hover:text-[#8B0000] transition-colors flex-shrink-0"
                      aria-label="Remove item"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity */}
                    <div className="flex items-center border border-gray-200">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors text-sm"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors text-sm"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <span className="text-sm font-semibold text-[#0A0A0A]">
                      {formatCurrency(item.price * item.quantity, item.product.currency)}
                    </span>
                  </div>

                  {/* Loyalty Points */}
                  <p className="text-[10px] text-[#C9A84C] mt-2">
                    +{Math.floor((item.price * item.quantity) / 100).toLocaleString()} loyalty points
                  </p>
                </div>
              </div>
            ))}

            {/* Continue Shopping */}
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gray-500 hover:text-[#C9A84C] transition-colors"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#F8F6F0] p-6 sticky top-24">
              <h2 className="font-display text-lg font-bold text-[#0A0A0A] mb-6">
                Order Summary
              </h2>

              {/* Discount Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                    placeholder="Discount code"
                    className="flex-1 bg-white border border-gray-300 px-3 py-2.5 text-xs focus:outline-none focus:border-[#C9A84C] transition-colors uppercase tracking-wider"
                  />
                  <button
                    onClick={applyDiscount}
                    className="bg-[#0A0A0A] text-white px-4 py-2.5 text-xs font-semibold tracking-wider uppercase hover:bg-[#1A1A1A] transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {discountError && (
                  <p className="text-xs text-[#8B0000] mt-1">{discountError}</p>
                )}
                {appliedDiscount && (
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-green-600">
                      ✓ Code &quot;{appliedDiscount.code}&quot; applied
                    </p>
                    <button
                      onClick={() => {
                        setAppliedDiscount(null);
                        setDiscountCode("");
                      }}
                      className="text-xs text-gray-400 hover:text-[#8B0000]"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 border-t border-gray-200 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{formatCurrency(subtotal, "NGN")}</span>
                </div>
                {appliedDiscount && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount ({appliedDiscount.code})</span>
                    <span>-{formatCurrency(discountAmount, "NGN")}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className={shippingCost === 0 ? "text-green-600 font-medium" : "font-medium"}>
                    {shippingCost === 0 ? "FREE" : formatCurrency(shippingCost, "NGN")}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <p className="text-xs text-gray-400">
                    Add {formatCurrency(150000 - subtotal, "NGN")} more for free shipping
                  </p>
                )}
              </div>

              <div className="border-t border-gray-300 mt-4 pt-4">
                <div className="flex justify-between">
                  <span className="font-semibold text-[#0A0A0A]">Total</span>
                  <span className="font-display text-xl font-bold text-[#0A0A0A]">
                    {formatCurrency(total, "NGN")}
                  </span>
                </div>
                <p className="text-xs text-[#C9A84C] mt-1 text-right">
                  +{Math.floor(total / 100).toLocaleString()} loyalty points
                </p>
              </div>

              <Link
                href="/checkout"
                className="block w-full bg-[#0A0A0A] text-white text-center py-4 mt-6 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-colors"
              >
                Proceed to Checkout
              </Link>

              {/* Payment Methods */}
              <div className="mt-4 text-center">
                <p className="text-[10px] text-gray-400 mb-2">Secure payment via</p>
                <div className="flex items-center justify-center gap-2">
                  {["Paystack", "Flutterwave", "Stripe"].map((p) => (
                    <span
                      key={p}
                      className="text-[9px] bg-gray-200 text-gray-500 px-2 py-1 rounded font-medium"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
