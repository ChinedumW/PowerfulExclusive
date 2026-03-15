"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { ProductCard } from "@/components/product/ProductCard";
import { MOCK_PRODUCTS, MOCK_REVIEWS, formatCurrency, getDiscountPercent } from "@/lib/mockData";
import type { ProductVariant } from "@/lib/types";

interface ProductPageProps {
  params: { slug: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = MOCK_PRODUCTS.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [inWishlist, setInWishlist] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "details" | "reviews">("description");

  const images = product.images || [
    { id: "1", url: product.primaryImage || "", altText: product.name, isPrimary: true },
  ];

  const uniqueSizes = [...new Set(product.variants.filter((v) => v.size).map((v) => v.size!))];
  const uniqueColors = [
    ...new Map(
      product.variants.filter((v) => v.colorHex).map((v) => [v.colorHex, v])
    ).values(),
  ];

  const hasDiscount = product.comparePrice && product.comparePrice > product.basePrice;
  const discountPercent = hasDiscount
    ? getDiscountPercent(product.basePrice, product.comparePrice!)
    : 0;

  const isOutOfStock = selectedVariant.stock === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const relatedProducts = MOCK_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category.slug === product.category.slug
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-8 tracking-wider uppercase">
          <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#C9A84C]">Products</Link>
          <span>/</span>
          <Link href={`/products?category=${product.category.slug}`} className="hover:text-[#C9A84C]">
            {product.category.name}
          </Link>
          <span>/</span>
          <span className="text-gray-700 truncate max-w-[200px]">{product.name}</span>
        </div>

        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left — Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[4/5] bg-[#F8F6F0] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${images[selectedImageIndex]?.url || product.primaryImage}')` }}
              />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNewArrival && (
                  <span className="bg-[#0A0A0A] text-white text-[9px] font-bold tracking-[0.15em] uppercase px-3 py-1.5">
                    New Arrival
                  </span>
                )}
                {product.isLimitedEdition && (
                  <span className="bg-[#C9A84C] text-[#0A0A0A] text-[9px] font-bold tracking-[0.15em] uppercase px-3 py-1.5">
                    Limited Edition
                  </span>
                )}
                {product.isExclusive && (
                  <span className="bg-[#0A0A0A] text-[#C9A84C] text-[9px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 border border-[#C9A84C]">
                    VIP Exclusive
                  </span>
                )}
                {hasDiscount && (
                  <span className="bg-[#8B0000] text-white text-[9px] font-bold tracking-[0.15em] uppercase px-3 py-1.5">
                    -{discountPercent}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImageIndex(i)}
                    className={`flex-shrink-0 w-20 h-24 bg-[#F8F6F0] overflow-hidden border-2 transition-colors ${
                      selectedImageIndex === i ? "border-[#0A0A0A]" : "border-transparent"
                    }`}
                  >
                    <div
                      className="w-full h-full bg-cover bg-center"
                      style={{ backgroundImage: `url('${img.url}')` }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right — Product Info */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            {/* Designer */}
            {product.designer && (
              <Link
                href={`/designers/${product.designer.slug}`}
                className="text-xs text-[#C9A84C] uppercase tracking-[0.25em] font-medium hover:text-[#B8973B] transition-colors"
              >
                {product.designer.name}
              </Link>
            )}

            {/* Product Name */}
            <h1 className="font-display text-2xl lg:text-3xl font-bold text-[#0A0A0A] mt-2 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            {product.reviewCount > 0 && (
              <div className="flex items-center gap-2 mt-3">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill={star <= Math.round(product.averageRating) ? "#C9A84C" : "none"}
                      stroke="#C9A84C"
                      strokeWidth="2"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-gray-500">
                  {product.averageRating} ({product.reviewCount} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-3 mt-4">
              <span className="font-display text-2xl font-bold text-[#0A0A0A]">
                {formatCurrency(selectedVariant.price || product.basePrice, product.currency)}
              </span>
              {hasDiscount && (
                <span className="text-base text-gray-400 line-through">
                  {formatCurrency(product.comparePrice!, product.currency)}
                </span>
              )}
              {hasDiscount && (
                <span className="text-sm text-[#8B0000] font-medium">
                  Save {discountPercent}%
                </span>
              )}
            </div>

            {/* Loyalty Points */}
            <div className="flex items-center gap-2 mt-2 bg-[#FDF8EC] px-3 py-2 border border-[#C9A84C]/30">
              <span className="text-[#C9A84C] text-xs">💎</span>
              <span className="text-xs text-gray-600">
                Earn{" "}
                <strong className="text-[#C9A84C]">
                  {Math.floor((selectedVariant.price || product.basePrice) / 100).toLocaleString()} points
                </strong>{" "}
                with this purchase
              </span>
            </div>

            <div className="border-t border-gray-100 my-6" />

            {/* Color Selection */}
            {uniqueColors.length > 1 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold tracking-[0.15em] uppercase text-[#0A0A0A]">
                    Color
                  </span>
                  <span className="text-xs text-gray-500">{selectedVariant.color}</span>
                </div>
                <div className="flex gap-2">
                  {uniqueColors.map((variant) => (
                    <button
                      key={variant.colorHex}
                      onClick={() => setSelectedVariant(variant)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedVariant.colorHex === variant.colorHex
                          ? "border-[#0A0A0A] scale-110"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                      style={{ backgroundColor: variant.colorHex || "#000" }}
                      title={variant.color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {uniqueSizes.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold tracking-[0.15em] uppercase text-[#0A0A0A]">
                    Size
                  </span>
                  <button className="text-xs text-[#C9A84C] hover:underline tracking-wider uppercase">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {uniqueSizes.map((size) => {
                    const variant = product.variants.find(
                      (v) => v.size === size && v.colorHex === selectedVariant.colorHex
                    ) || product.variants.find((v) => v.size === size);
                    const outOfStock = !variant || variant.stock === 0;

                    return (
                      <button
                        key={size}
                        onClick={() => variant && setSelectedVariant(variant)}
                        disabled={outOfStock}
                        className={`min-w-[44px] h-11 px-3 text-xs border transition-colors ${
                          selectedVariant.size === size
                            ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                            : outOfStock
                            ? "border-gray-200 text-gray-300 cursor-not-allowed line-through"
                            : "border-gray-300 text-gray-700 hover:border-[#0A0A0A]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-[#0A0A0A] block mb-3">
                Quantity
              </span>
              <div className="flex items-center border border-gray-300 w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  −
                </button>
                <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(selectedVariant.stock, quantity + 1))}
                  disabled={quantity >= selectedVariant.stock}
                  className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-40"
                >
                  +
                </button>
              </div>
              {selectedVariant.stock <= 3 && selectedVariant.stock > 0 && (
                <p className="text-xs text-[#8B0000] mt-2">
                  Only {selectedVariant.stock} left in stock
                </p>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`w-full py-4 text-sm font-semibold tracking-[0.2em] uppercase transition-colors ${
                  addedToCart
                    ? "bg-[#C9A84C] text-[#0A0A0A]"
                    : isOutOfStock
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#0A0A0A] text-white hover:bg-[#1A1A1A]"
                }`}
              >
                {addedToCart
                  ? "✓ Added to Cart"
                  : isOutOfStock
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>

              <button
                onClick={() => setInWishlist(!inWishlist)}
                className={`w-full py-4 text-sm font-semibold tracking-[0.2em] uppercase border transition-colors ${
                  inWishlist
                    ? "border-[#C9A84C] text-[#C9A84C] bg-[#FDF8EC]"
                    : "border-gray-300 text-gray-700 hover:border-[#0A0A0A]"
                }`}
              >
                {inWishlist ? "♥ Saved to Wishlist" : "♡ Add to Wishlist"}
              </button>
            </div>

            {/* Trust Signals */}
            <div className="mt-6 space-y-2.5 border-t border-gray-100 pt-6">
              {[
                { icon: "🚚", text: "Free express shipping on orders over ₦150,000" },
                { icon: "↩", text: "Free returns within 30 days" },
                { icon: "✦", text: "Authenticity guaranteed — every piece verified" },
                { icon: "🔒", text: "Secure checkout with SSL encryption" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-xs text-gray-500">
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16 border-t border-gray-200">
          <div className="flex gap-8 border-b border-gray-200">
            {(["description", "details", "reviews"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 text-xs font-semibold tracking-[0.2em] uppercase transition-colors border-b-2 -mb-px ${
                  activeTab === tab
                    ? "border-[#0A0A0A] text-[#0A0A0A]"
                    : "border-transparent text-gray-400 hover:text-gray-700"
                }`}
              >
                {tab === "reviews" ? `Reviews (${product.reviewCount})` : tab}
              </button>
            ))}
          </div>

          <div className="py-8 max-w-3xl">
            {activeTab === "description" && (
              <div className="prose prose-sm text-gray-600 leading-relaxed">
                <p>{product.description}</p>
              </div>
            )}

            {activeTab === "details" && (
              <div className="space-y-4">
                {product.materials && product.materials.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A] mb-2">
                      Materials
                    </h4>
                    <ul className="space-y-1">
                      {product.materials.map((m) => (
                        <li key={m} className="text-sm text-gray-600">• {m}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {product.careInstructions && (
                  <div>
                    <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A] mb-2">
                      Care Instructions
                    </h4>
                    <p className="text-sm text-gray-600">{product.careInstructions}</p>
                  </div>
                )}
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A] mb-2">
                    SKU
                  </h4>
                  <p className="text-sm text-gray-600">{selectedVariant.sku}</p>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                {/* Rating Summary */}
                <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
                  <div className="text-center">
                    <div className="font-display text-5xl font-bold text-[#0A0A0A]">
                      {product.averageRating}
                    </div>
                    <div className="flex justify-center mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} width="14" height="14" viewBox="0 0 24 24"
                          fill={star <= Math.round(product.averageRating) ? "#C9A84C" : "none"}
                          stroke="#C9A84C" strokeWidth="2">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{product.reviewCount} reviews</p>
                  </div>
                </div>

                {/* Reviews List */}
                {MOCK_REVIEWS.map((review) => (
                  <div key={review.id} className="pb-6 border-b border-gray-100 last:border-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-[#0A0A0A]">
                            {review.userName}
                          </span>
                          {review.isVerified && (
                            <span className="text-[9px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full tracking-wider uppercase">
                              Verified Purchase
                            </span>
                          )}
                        </div>
                        <div className="flex mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg key={star} width="12" height="12" viewBox="0 0 24 24"
                              fill={star <= review.rating ? "#C9A84C" : "none"}
                              stroke="#C9A84C" strokeWidth="2">
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">
                        {new Date(review.createdAt).toLocaleDateString("en-NG", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    {review.title && (
                      <h4 className="text-sm font-semibold text-[#0A0A0A] mb-1">
                        {review.title}
                      </h4>
                    )}
                    <p className="text-sm text-gray-600 leading-relaxed">{review.body}</p>
                    <button className="text-xs text-gray-400 mt-2 hover:text-gray-600">
                      Helpful ({review.helpfulCount})
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-gray-200 pt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-2xl font-bold text-[#0A0A0A]">
                You May Also Like
              </h2>
              <Link
                href={`/products?category=${product.category.slug}`}
                className="text-xs tracking-[0.2em] uppercase text-gray-500 hover:text-[#C9A84C] transition-colors"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
