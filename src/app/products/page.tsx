"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { ProductCard } from "@/components/product/ProductCard";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/mockData";
import type { Product } from "@/lib/types";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "popular", label: "Most Popular" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "36", "37", "38", "39", "40", "41", "42"];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000000]);
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [exclusiveOnly, setExclusiveOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    let products = [...MOCK_PRODUCTS];

    if (selectedCategory) {
      products = products.filter((p) => p.category.slug === selectedCategory);
    }

    if (inStockOnly) {
      products = products.filter((p) => p.variants.some((v) => v.stock > 0));
    }

    if (exclusiveOnly) {
      products = products.filter((p) => p.isExclusive);
    }

    if (selectedSizes.length > 0) {
      products = products.filter((p) =>
        p.variants.some(
          (v) => v.size && selectedSizes.includes(v.size) && v.stock > 0
        )
      );
    }

    products = products.filter(
      (p) => p.basePrice >= priceRange[0] && p.basePrice <= priceRange[1]
    );

    switch (sortBy) {
      case "price_asc":
        products.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case "price_desc":
        products.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case "popular":
        products.sort((a, b) => b.totalSold - a.totalSold);
        break;
      case "rating":
        products.sort((a, b) => b.averageRating - a.averageRating);
        break;
      case "newest":
      default:
        products = products.filter((p) => p.isNewArrival).concat(
          products.filter((p) => !p.isNewArrival)
        );
        break;
    }

    return products;
  }, [selectedCategory, selectedSizes, priceRange, sortBy, inStockOnly, exclusiveOnly]);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />

      {/* Page Header */}
      <div className="bg-[#F8F6F0] py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-3 tracking-wider uppercase">
            <a href="/" className="hover:text-[#C9A84C]">Home</a>
            <span>/</span>
            <span className="text-gray-700">All Products</span>
          </div>
          <h1 className="font-display text-3xl lg:text-4xl font-bold text-[#0A0A0A]">
            {selectedCategory
              ? MOCK_CATEGORIES.find((c) => c.slug === selectedCategory)?.name || "Products"
              : "All Products"}
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            {filteredProducts.length} products
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters — Desktop */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A] mb-4">
                  Category
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`block text-sm w-full text-left py-1 transition-colors ${
                      !selectedCategory
                        ? "text-[#C9A84C] font-medium"
                        : "text-gray-600 hover:text-[#0A0A0A]"
                    }`}
                  >
                    All Products
                  </button>
                  {MOCK_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`block text-sm w-full text-left py-1 transition-colors ${
                        selectedCategory === cat.slug
                          ? "text-[#C9A84C] font-medium"
                          : "text-gray-600 hover:text-[#0A0A0A]"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A] mb-4">
                  Price Range
                </h3>
                <div className="space-y-2">
                  {[
                    { label: "Under ₦100,000", min: 0, max: 100000 },
                    { label: "₦100K – ₦300K", min: 100000, max: 300000 },
                    { label: "₦300K – ₦600K", min: 300000, max: 600000 },
                    { label: "₦600K – ₦1M", min: 600000, max: 1000000 },
                    { label: "Over ₦1M", min: 1000000, max: 2000000 },
                  ].map((range) => (
                    <button
                      key={range.label}
                      onClick={() => setPriceRange([range.min, range.max])}
                      className={`block text-sm w-full text-left py-1 transition-colors ${
                        priceRange[0] === range.min && priceRange[1] === range.max
                          ? "text-[#C9A84C] font-medium"
                          : "text-gray-600 hover:text-[#0A0A0A]"
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A] mb-4">
                  Size
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`w-10 h-10 text-xs border transition-colors ${
                        selectedSizes.includes(size)
                          ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                          : "border-gray-300 text-gray-600 hover:border-[#0A0A0A]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filters */}
              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A] mb-4">
                  Filters
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inStockOnly}
                      onChange={(e) => setInStockOnly(e.target.checked)}
                      className="w-4 h-4 accent-[#C9A84C]"
                    />
                    <span className="text-sm text-gray-600">In Stock Only</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exclusiveOnly}
                      onChange={(e) => setExclusiveOnly(e.target.checked)}
                      className="w-4 h-4 accent-[#C9A84C]"
                    />
                    <span className="text-sm text-gray-600">VIP Exclusive</span>
                  </label>
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedCategory || selectedSizes.length > 0 || inStockOnly || exclusiveOnly) && (
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedSizes([]);
                    setPriceRange([0, 2000000]);
                    setInStockOnly(false);
                    setExclusiveOnly(false);
                  }}
                  className="text-xs text-[#8B0000] tracking-wider uppercase hover:underline"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
              <button
                className="lg:hidden flex items-center gap-2 text-xs tracking-wider uppercase text-gray-700 border border-gray-300 px-4 py-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="8" y1="12" x2="20" y2="12" />
                  <line x1="12" y1="18" x2="20" y2="18" />
                </svg>
                Filters
              </button>

              <span className="text-sm text-gray-500 hidden lg:block">
                {filteredProducts.length} products
              </span>

              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500 hidden sm:block tracking-wider uppercase">
                  Sort by:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs border border-gray-300 px-3 py-2 focus:outline-none focus:border-[#C9A84C] bg-white"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg mb-4">No products found</p>
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedSizes([]);
                    setPriceRange([0, 2000000]);
                    setInStockOnly(false);
                    setExclusiveOnly(false);
                  }}
                  className="text-xs tracking-wider uppercase text-[#C9A84C] hover:underline"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
