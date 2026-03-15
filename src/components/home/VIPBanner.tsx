import Link from "next/link";

export function VIPBanner() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-[#0A0A0A]/85" />

      {/* Gold decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Diamond Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 border border-[#C9A84C] rotate-45 flex items-center justify-center">
            <span className="text-[#C9A84C] text-lg -rotate-45">💎</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="w-16 h-px bg-[#C9A84C]" />
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-light">
            Exclusive Membership
          </span>
          <div className="w-16 h-px bg-[#C9A84C]" />
        </div>

        <h2 className="font-display text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Join the
          <br />
          <span className="text-[#C9A84C]">Powerful Exclusive</span>
          <br />
          VIP Circle
        </h2>

        <p className="text-gray-300 text-base lg:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Unlock a world of privileges. From early access to exclusive collections and personal styling sessions to private shopping events and bespoke concierge service — your luxury journey begins here.
        </p>

        {/* Tier Preview */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-10 max-w-2xl mx-auto">
          {[
            { tier: "Bronze", color: "#CD7F32" },
            { tier: "Silver", color: "#C0C0C0" },
            { tier: "Gold", color: "#C9A84C" },
            { tier: "Platinum", color: "#E5E4E2" },
            { tier: "Diamond", color: "#B9F2FF" },
            { tier: "Obsidian", color: "#0A0A0A", border: "#C9A84C" },
          ].map(({ tier, color, border }) => (
            <div
              key={tier}
              className="flex flex-col items-center gap-1.5"
            >
              <div
                className="w-8 h-8 rounded-full border-2"
                style={{
                  backgroundColor: color,
                  borderColor: border || color,
                }}
              />
              <span className="text-[9px] text-gray-400 tracking-wider uppercase">
                {tier}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/register"
            className="bg-[#C9A84C] text-[#0A0A0A] px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#B8973B] transition-colors w-full sm:w-auto"
          >
            Join Now — It&apos;s Free
          </Link>
          <Link
            href="/vip/tiers"
            className="border border-[#C9A84C] text-[#C9A84C] px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-colors w-full sm:w-auto"
          >
            Explore Benefits
          </Link>
        </div>
      </div>
    </section>
  );
}
