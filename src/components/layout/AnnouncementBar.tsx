"use client";

import { useState } from "react";
import { X } from "lucide-react";

const announcements = [
  "✦ Free express shipping on orders over ₦150,000 ✦",
  "✦ New Autumn/Winter 2026 Collection — Now Available ✦",
  "✦ VIP Members: Earn 2x points this weekend ✦",
];

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isVisible) return null;

  return (
    <div className="bg-[#0A0A0A] text-white py-2.5 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <div className="flex items-center gap-8 overflow-hidden">
          <div className="animate-marquee flex gap-16 whitespace-nowrap">
            {[...announcements, ...announcements].map((announcement, i) => (
              <span
                key={i}
                className="text-xs tracking-[0.15em] uppercase font-light text-[#C9A84C]"
              >
                {announcement}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          aria-label="Close announcement"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
