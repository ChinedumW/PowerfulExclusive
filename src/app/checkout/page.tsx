"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { MOCK_PRODUCTS, formatCurrency } from "@/lib/mockData";

const MOCK_CART_ITEMS = [
  { id: "item-1", product: MOCK_PRODUCTS[0], variant: MOCK_PRODUCTS[0].variants[1], quantity: 1, price: MOCK_PRODUCTS[0].basePrice },
  { id: "item-2", product: MOCK_PRODUCTS[3], variant: MOCK_PRODUCTS[3].variants[1], quantity: 1, price: MOCK_PRODUCTS[3].basePrice },
];

type Step = "address" | "shipping" | "payment" | "confirmation";

const PAYMENT_PROVIDERS = [
  { id: "PAYSTACK", name: "Paystack", desc: "Cards, Bank Transfer, USSD, Mobile Money", recommended: true },
  { id: "FLUTTERWAVE", name: "Flutterwave", desc: "Cards, Mobile Money, Bank Transfer (Pan-Africa)", recommended: false },
  { id: "STRIPE", name: "Stripe", desc: "International Cards, Apple Pay, Google Pay", recommended: false },
];

export default function CheckoutPage() {
  const [step, setStep] = useState<Step>("address");
  const [selectedPayment, setSelectedPayment] = useState("PAYSTACK");
  const [isProcessing, setIsProcessing] = useState(false);
  const [address, setAddress] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    addressLine1: "", addressLine2: "", city: "", state: "", country: "Nigeria",
  });

  const subtotal = MOCK_CART_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = subtotal >= 150000 ? 0 : 5000;
  const total = subtotal + shippingCost;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setStep("confirmation");
    setIsProcessing(false);
  };

  const STEPS = [
    { id: "address", label: "Address" },
    { id: "shipping", label: "Shipping" },
    { id: "payment", label: "Payment" },
    { id: "confirmation", label: "Confirmation" },
  ];

  if (step === "confirmation") {
    return (
      <div className="min-h-screen bg-white">
        <AnnouncementBar />
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <div className="w-16 h-16 bg-[#C9A84C] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="font-display text-3xl font-bold text-[#0A0A0A] mb-3">
            Order Confirmed!
          </h1>
          <p className="text-gray-500 mb-2">
            Thank you for your purchase. Your order number is:
          </p>
          <p className="font-display text-xl font-bold text-[#C9A84C] mb-6">
            PE-20260304-100001
          </p>
          <p className="text-sm text-gray-500 mb-8">
            A confirmation email has been sent to your email address. Your order will be delivered within 2-5 business days.
          </p>
          <div className="bg-[#FDF8EC] border border-[#C9A84C]/30 p-4 mb-8">
            <p className="text-sm text-gray-700">
              🎉 You earned <strong className="text-[#C9A84C]">{Math.floor(total / 100).toLocaleString()} loyalty points</strong> with this purchase!
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/account/orders"
              className="bg-[#0A0A0A] text-white px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-colors"
            >
              Track Your Order
            </Link>
            <Link
              href="/products"
              className="border border-gray-300 text-gray-700 px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase hover:border-[#0A0A0A] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-8 tracking-wider uppercase">
          <Link href="/cart" className="hover:text-[#C9A84C]">Cart</Link>
          <span>/</span>
          <span className="text-gray-700">Checkout</span>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-10">
          {STEPS.filter(s => s.id !== "confirmation").map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    step === s.id
                      ? "bg-[#0A0A0A] text-white"
                      : STEPS.findIndex(x => x.id === step) > i
                      ? "bg-[#C9A84C] text-[#0A0A0A]"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {STEPS.findIndex(x => x.id === step) > i ? "✓" : i + 1}
                </div>
                <span className="text-[10px] tracking-wider uppercase mt-1 text-gray-500">
                  {s.label}
                </span>
              </div>
              {i < 2 && (
                <div className={`w-16 sm:w-24 h-px mx-2 mb-4 ${
                  STEPS.findIndex(x => x.id === step) > i ? "bg-[#C9A84C]" : "bg-gray-200"
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left — Form */}
          <div className="lg:col-span-2">
            {/* Address Step */}
            {step === "address" && (
              <div>
                <h2 className="font-display text-xl font-bold text-[#0A0A0A] mb-6">
                  Delivery Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { key: "firstName", label: "First Name", type: "text", col: 1 },
                    { key: "lastName", label: "Last Name", type: "text", col: 1 },
                    { key: "email", label: "Email Address", type: "email", col: 2 },
                    { key: "phone", label: "Phone Number", type: "tel", col: 2 },
                    { key: "addressLine1", label: "Address Line 1", type: "text", col: 2 },
                    { key: "addressLine2", label: "Address Line 2 (Optional)", type: "text", col: 2 },
                    { key: "city", label: "City", type: "text", col: 1 },
                    { key: "state", label: "State", type: "text", col: 1 },
                  ].map((field) => (
                    <div key={field.key} className={field.col === 2 ? "sm:col-span-2" : ""}>
                      <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-1.5">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        value={address[field.key as keyof typeof address]}
                        onChange={(e) => setAddress({ ...address, [field.key]: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-1.5">
                      Country
                    </label>
                    <select
                      value={address.country}
                      onChange={(e) => setAddress({ ...address, country: e.target.value })}
                      className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors bg-white"
                    >
                      <option>Nigeria</option>
                      <option>Ghana</option>
                      <option>Kenya</option>
                      <option>South Africa</option>
                      <option>United Kingdom</option>
                      <option>United States</option>
                    </select>
                  </div>
                </div>
                <button
                  onClick={() => setStep("shipping")}
                  className="mt-6 bg-[#0A0A0A] text-white px-10 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-colors"
                >
                  Continue to Shipping
                </button>
              </div>
            )}

            {/* Shipping Step */}
            {step === "shipping" && (
              <div>
                <h2 className="font-display text-xl font-bold text-[#0A0A0A] mb-6">
                  Shipping Method
                </h2>
                <div className="space-y-3">
                  {[
                    { id: "standard", label: "Standard Delivery", desc: "3-5 business days", price: 5000 },
                    { id: "express", label: "Express Delivery", desc: "1-2 business days", price: 15000 },
                    { id: "same_day", label: "Same Day Delivery", desc: "Lagos only — order before 12pm", price: 25000 },
                  ].map((option) => (
                    <label
                      key={option.id}
                      className="flex items-center justify-between p-4 border border-gray-200 cursor-pointer hover:border-[#C9A84C] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" defaultChecked={option.id === "standard"} className="accent-[#C9A84C]" />
                        <div>
                          <p className="text-sm font-medium text-[#0A0A0A]">{option.label}</p>
                          <p className="text-xs text-gray-400">{option.desc}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-[#0A0A0A]">
                        {option.price === 0 ? "FREE" : formatCurrency(option.price, "NGN")}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep("address")}
                    className="border border-gray-300 text-gray-700 px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:border-[#0A0A0A] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep("payment")}
                    className="bg-[#0A0A0A] text-white px-10 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-colors"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {/* Payment Step */}
            {step === "payment" && (
              <div>
                <h2 className="font-display text-xl font-bold text-[#0A0A0A] mb-6">
                  Payment Method
                </h2>
                <div className="space-y-3 mb-6">
                  {PAYMENT_PROVIDERS.map((provider) => (
                    <label
                      key={provider.id}
                      className={`flex items-center gap-4 p-4 border-2 cursor-pointer transition-all ${
                        selectedPayment === provider.id
                          ? "border-[#0A0A0A] bg-gray-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={provider.id}
                        checked={selectedPayment === provider.id}
                        onChange={() => setSelectedPayment(provider.id)}
                        className="accent-[#C9A84C]"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#0A0A0A]">{provider.name}</span>
                          {provider.recommended && (
                            <span className="text-[9px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full tracking-wider uppercase font-medium">
                              Recommended
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 mt-0.5">{provider.desc}</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedPayment === provider.id ? "border-[#0A0A0A]" : "border-gray-300"
                      }`}>
                        {selectedPayment === provider.id && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#0A0A0A]" />
                        )}
                      </div>
                    </label>
                  ))}
                </div>

                {/* Security Note */}
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>Your payment information is encrypted and secure</span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep("shipping")}
                    className="border border-gray-300 text-gray-700 px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:border-[#0A0A0A] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="flex-1 bg-[#C9A84C] text-[#0A0A0A] py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#B8973B] disabled:opacity-70 transition-colors"
                  >
                    {isProcessing ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      `Pay ${formatCurrency(total, "NGN")}`
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right — Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#F8F6F0] p-6 sticky top-24">
              <h3 className="font-display text-base font-bold text-[#0A0A0A] mb-4">
                Order Summary
              </h3>

              {/* Items */}
              <div className="space-y-3 mb-4">
                {MOCK_CART_ITEMS.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div
                      className="w-14 h-18 bg-[#E8E4DC] bg-cover bg-center flex-shrink-0"
                      style={{ backgroundImage: `url('${item.product.primaryImage}')`, height: "72px" }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#0A0A0A] line-clamp-2">
                        {item.product.name}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {item.variant.size} / {item.variant.color} × {item.quantity}
                      </p>
                      <p className="text-xs font-semibold text-[#0A0A0A] mt-1">
                        {formatCurrency(item.price * item.quantity, "NGN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span>{formatCurrency(subtotal, "NGN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className={shippingCost === 0 ? "text-green-600" : ""}>
                    {shippingCost === 0 ? "FREE" : formatCurrency(shippingCost, "NGN")}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-[#0A0A0A] pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="font-display text-lg">{formatCurrency(total, "NGN")}</span>
                </div>
              </div>

              <p className="text-[10px] text-[#C9A84C] mt-2 text-right">
                +{Math.floor(total / 100).toLocaleString()} loyalty points
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
