import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/types";

interface NewArrivalsProps {
  products: Product[];
}

export function NewArrivals({ products }: NewArrivalsProps) {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-px bg-[#C9A84C]" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-light">
                Just Arrived
              </span>
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#0A0A0A]">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/products?filter=new"
            className="hidden sm:flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gray-600 hover:text-[#C9A84C] transition-colors border-b border-transparent hover:border-[#C9A84C] pb-0.5"
          >
            View All New Arrivals
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile See All */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products?filter=new"
            className="inline-block border border-[#0A0A0A] text-[#0A0A0A] px-8 py-3 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#0A0A0A] hover:text-white transition-colors"
          >
            View All New Arrivals
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="mt-12 text-center hidden sm:block">
          <Link
            href="/products"
            className="inline-block bg-[#0A0A0A] text-white px-12 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-colors"
          >
            Shop All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
