import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Hero Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">
        {/* Left Panel — Main Hero */}
        <div className="relative bg-[#0A0A0A] flex items-end p-8 lg:p-16 min-h-[60vh] lg:min-h-[85vh]">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80')",
            }}
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Content */}
          <div className="relative z-10 max-w-lg">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-px bg-[#C9A84C]" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-light">
                New Collection
              </span>
            </div>
            <h1 className="font-display text-4xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Autumn
              <br />
              <span className="text-[#C9A84C]">Winter</span>
              <br />
              2026
            </h1>
            <p className="text-gray-300 text-sm lg:text-base leading-relaxed mb-8 max-w-sm">
              A celebration of Nigerian luxury through the lens of contemporary fashion. Crafted for those who define elegance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/collections/aw-2026"
                className="bg-[#C9A84C] text-[#0A0A0A] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B8973B] transition-colors"
              >
                Explore Collection
              </Link>
              <Link
                href="/products"
                className="border border-white text-white px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white hover:text-[#0A0A0A] transition-colors"
              >
                Shop All
              </Link>
            </div>
          </div>
        </div>

        {/* Right Panel — Split into 2 */}
        <div className="grid grid-rows-2">
          {/* Top Right */}
          <div className="relative bg-[#F8F6F0] flex items-end p-8 lg:p-10 min-h-[40vh] lg:min-h-0">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-80"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="relative z-10">
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-light block mb-2">
                Heritage Luxe
              </span>
              <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-3">
                African Artistry
              </h2>
              <Link
                href="/collections/heritage-luxe"
                className="text-white text-xs tracking-[0.2em] uppercase border-b border-[#C9A84C] pb-0.5 hover:text-[#C9A84C] transition-colors"
              >
                Discover More
              </Link>
            </div>
          </div>

          {/* Bottom Right */}
          <div className="relative bg-[#0A0A0A] flex items-end p-8 lg:p-10 min-h-[40vh] lg:min-h-0">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-50"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-4 h-px bg-[#C9A84C]" />
                <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-light">
                  VIP Exclusive
                </span>
              </div>
              <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-3">
                The Obsidian Edit
              </h2>
              <Link
                href="/collections/obsidian-edit"
                className="text-white text-xs tracking-[0.2em] uppercase border-b border-[#C9A84C] pb-0.5 hover:text-[#C9A84C] transition-colors"
              >
                Members Only
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
