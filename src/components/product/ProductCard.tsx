"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatCurrency, getDiscountPercent } from "@/lib/mockData";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(
    product.variants[0]?.colorHex || null
  );
  const [inWishlist, setInWishlist] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const hasDiscount =
    product.comparePrice && product.comparePrice > product.basePrice;
  const discountPercent = hasDiscount
    ? getDiscountPercent(product.basePrice, product.comparePrice!)
    : 0;

  const uniqueColors = [
    ...new Map(
      product.variants
        .filter((v) => v.colorHex)
        .map((v) => [v.colorHex, v])
    ).values(),
  ];

  const isOutOfStock = product.variants.every((v) => v.stock === 0);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setInWishlist(!inWishlist);
  };

  return (
    <div
      className={`group relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-[#F8F6F0]">
          {/* Product Image */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage: `url('${product.primaryImage || "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"}')`,
            }}
          />

          {/* Overlay on hover */}
          <div
            className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNewArrival && (
              <span className="bg-[#0A0A0A] text-white text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1">
                New
              </span>
            )}
            {product.isLimitedEdition && (
              <span className="bg-[#C9A84C] text-[#0A0A0A] text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1">
                Limited
              </span>
            )}
            {product.isExclusive && (
              <span className="bg-[#0A0A0A] text-[#C9A84C] text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 border border-[#C9A84C]">
                VIP Only
              </span>
            )}
            {hasDiscount && (
              <span className="bg-[#8B0000] text-white text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1">
                -{discountPercent}%
              </span>
            )}
            {isOutOfStock && (
              <span className="bg-gray-500 text-white text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1">
                Sold Out
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center transition-all duration-200 ${
              isHovered || inWishlist ? "opacity-100" : "opacity-0"
            } ${
              inWishlist
                ? "bg-[#C9A84C] text-[#0A0A0A]"
                : "bg-white/90 text-gray-700 hover:bg-[#C9A84C] hover:text-[#0A0A0A]"
            }`}
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={inWishlist ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          {/* Quick Add to Cart */}
          {!isOutOfStock && (
            <div
              className={`absolute bottom-0 left-0 right-0 transition-all duration-300 ${
                isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
            >
              <button
                onClick={handleAddToCart}
                className={`w-full py-3 text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${
                  addedToCart
                    ? "bg-[#C9A84C] text-[#0A0A0A]"
                    : "bg-[#0A0A0A] text-white hover:bg-[#1A1A1A]"
                }`}
              >
                {addedToCart ? "✓ Added to Cart" : "Quick Add"}
              </button>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="pt-3 pb-1">
        {/* Designer */}
        {product.designer && (
          <Link
            href={`/designers/${product.designer.slug}`}
            className="text-[10px] text-[#C9A84C] uppercase tracking-[0.2em] font-medium hover:text-[#B8973B] transition-colors"
          >
            {product.designer.name}
          </Link>
        )}

        {/* Product Name */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium text-[#0A0A0A] mt-0.5 hover:text-gray-600 transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-sm font-semibold text-[#0A0A0A]">
            {formatCurrency(product.basePrice, product.currency)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              {formatCurrency(product.comparePrice!, product.currency)}
            </span>
          )}
        </div>

        {/* Color Swatches */}
        {uniqueColors.length > 1 && (
          <div className="flex items-center gap-1.5 mt-2">
            {uniqueColors.slice(0, 6).map((variant) => (
              <button
                key={variant.colorHex}
                onClick={() => setSelectedColor(variant.colorHex!)}
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  selectedColor === variant.colorHex
                    ? "border-[#0A0A0A] scale-110"
                    : "border-transparent hover:border-gray-300"
                }`}
                style={{ backgroundColor: variant.colorHex || "#000" }}
                title={variant.color}
              />
            ))}
            {uniqueColors.length > 6 && (
              <span className="text-[10px] text-gray-400">
                +{uniqueColors.length - 6}
              </span>
            )}
          </div>
        )}

        {/* Rating */}
        {product.reviewCount > 0 && (
          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill={star <= Math.round(product.averageRating) ? "#C9A84C" : "none"}
                  stroke="#C9A84C"
                  strokeWidth="2"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
          </div>
        )}
      </div>
    </div>
  );
}
