export function TrustBadges() {
  const badges = [
    {
      icon: "🚚",
      title: "Free Express Shipping",
      desc: "On orders over ₦150,000",
    },
    {
      icon: "✦",
      title: "Authenticity Guaranteed",
      desc: "Every piece is verified genuine",
    },
    {
      icon: "↩",
      title: "Easy Returns",
      desc: "30-day hassle-free returns",
    },
    {
      icon: "🔒",
      title: "Secure Payments",
      desc: "256-bit SSL encryption",
    },
    {
      icon: "💎",
      title: "VIP Rewards",
      desc: "Earn points on every purchase",
    },
  ];

  return (
    <section className="bg-[#F8F6F0] border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-x divide-gray-200">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className="flex flex-col items-center text-center py-6 px-4 gap-2"
            >
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#0A0A0A]">
                  {badge.title}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
