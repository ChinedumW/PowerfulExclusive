import Link from "next/link";
import type { Collection } from "@/lib/types";

interface FeaturedCollectionsProps {
  collections: Collection[];
}

export function FeaturedCollections({ collections }: FeaturedCollectionsProps) {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-light">
              Curated For You
            </span>
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#0A0A0A]">
            Featured Collections
          </h2>
        </div>
        <Link
          href="/collections"
          className="hidden sm:flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gray-600 hover:text-[#C9A84C] transition-colors border-b border-transparent hover:border-[#C9A84C] pb-0.5"
        >
          View All Collections
        </Link>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {collections.slice(0, 3).map((collection, index) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.slug}`}
            className={`group relative overflow-hidden ${
              index === 0 ? "md:col-span-2 md:row-span-1" : ""
            }`}
          >
            <div
              className={`relative bg-gray-100 overflow-hidden ${
                index === 0 ? "aspect-[16/9] md:aspect-[2/1]" : "aspect-[4/5]"
              }`}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${collection.coverImage}')`,
                }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* VIP Badge */}
              {collection.isExclusive && (
                <div className="absolute top-4 left-4 bg-[#C9A84C] text-[#0A0A0A] text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5">
                  VIP Exclusive
                </div>
              )}

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <h3 className="font-display text-xl lg:text-2xl font-bold text-white mb-2">
                  {collection.name}
                </h3>
                {collection.description && (
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2 max-w-sm">
                    {collection.description}
                  </p>
                )}
                <span className="inline-flex items-center gap-2 text-white text-xs tracking-[0.2em] uppercase border-b border-[#C9A84C] pb-0.5 group-hover:text-[#C9A84C] transition-colors">
                  Explore Collection
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile See All */}
      <div className="mt-6 text-center sm:hidden">
        <Link
          href="/collections"
          className="text-xs tracking-[0.2em] uppercase text-gray-600 hover:text-[#C9A84C] transition-colors border-b border-gray-300 pb-0.5"
        >
          View All Collections
        </Link>
      </div>
    </section>
  );
}
