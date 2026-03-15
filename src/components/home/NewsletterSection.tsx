"use client";

import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="py-16 lg:py-24 bg-[#0A0A0A]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Decorative */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-12 h-px bg-[#C9A84C]" />
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-light">
            Stay Connected
          </span>
          <div className="w-12 h-px bg-[#C9A84C]" />
        </div>

        <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
          The Exclusive Edit
        </h2>
        <p className="text-gray-400 text-sm lg:text-base leading-relaxed mb-8">
          Subscribe to receive early access to new collections, exclusive offers, styling inspiration, and invitations to private events. For the discerning few.
        </p>

        {status === "success" ? (
          <div className="bg-[#C9A84C]/10 border border-[#C9A84C] px-8 py-6">
            <p className="text-[#C9A84C] font-medium tracking-wider">
              ✦ Welcome to the Powerful Exclusive circle
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Your first exclusive offer is on its way.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 bg-transparent border border-gray-700 text-white placeholder-gray-500 px-5 py-3.5 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="bg-[#C9A84C] text-[#0A0A0A] px-8 py-3.5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#B8973B] disabled:opacity-70 transition-colors whitespace-nowrap"
            >
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        )}

        <p className="text-gray-600 text-xs mt-4">
          By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
        </p>

        {/* Social Proof */}
        <div className="flex items-center justify-center gap-6 mt-10 pt-10 border-t border-gray-800">
          <div className="text-center">
            <div className="font-display text-2xl font-bold text-[#C9A84C]">50K+</div>
            <div className="text-xs text-gray-500 tracking-wider uppercase mt-0.5">Members</div>
          </div>
          <div className="w-px h-10 bg-gray-800" />
          <div className="text-center">
            <div className="font-display text-2xl font-bold text-[#C9A84C]">200+</div>
            <div className="text-xs text-gray-500 tracking-wider uppercase mt-0.5">Designers</div>
          </div>
          <div className="w-px h-10 bg-gray-800" />
          <div className="text-center">
            <div className="font-display text-2xl font-bold text-[#C9A84C]">₦2B+</div>
            <div className="text-xs text-gray-500 tracking-wider uppercase mt-0.5">In Sales</div>
          </div>
          <div className="w-px h-10 bg-gray-800" />
          <div className="text-center">
            <div className="font-display text-2xl font-bold text-[#C9A84C]">4.9★</div>
            <div className="text-xs text-gray-500 tracking-wider uppercase mt-0.5">Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
