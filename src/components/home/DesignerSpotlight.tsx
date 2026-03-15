import Link from "next/link";
import type { Designer } from "@/lib/types";

interface DesignerSpotlightProps {
  designers: Designer[];
}

export function DesignerSpotlight({ designers }: DesignerSpotlightProps) {
  return (
    <section className="py-16 lg:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-light">
              The Creators
            </span>
            <div className="w-8 h-px bg-[#C9A84C]" />
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#0A0A0A]">
            Featured Designers
          </h2>
          <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto">
            Discover the visionary talents behind Africa&apos;s most coveted luxury fashion
          </p>
        </div>

        {/* Designers Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {designers.map((designer) => (
            <Link
              key={designer.id}
              href={`/designers/${designer.slug}`}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-200 mb-4">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${designer.coverImage}')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-white text-xs tracking-[0.2em] uppercase border-b border-[#C9A84C] pb-0.5">
                    View Collection
                  </span>
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-display text-base font-semibold text-[#0A0A0A] group-hover:text-[#C9A84C] transition-colors">
                  {designer.name}
                </h3>
                {designer.country && (
                  <p className="text-xs text-gray-400 mt-0.5 tracking-wider uppercase">
                    {designer.country}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/designers"
            className="inline-block border border-[#0A0A0A] text-[#0A0A0A] px-10 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#0A0A0A] hover:text-white transition-colors"
          >
            All Designers
          </Link>
        </div>
      </div>
    </section>
  );
}
