"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { VIP_TIER_CONFIG, formatCurrency } from "@/lib/mockData";

// Mock user data
const MOCK_USER = {
  firstName: "Amara",
  lastName: "Okafor",
  email: "amara.okafor@example.com",
  phone: "+234 801 234 5678",
  avatar: null,
  profile: {
    vipTier: "GOLD" as const,
    totalSpent: 750000,
    vipSince: "2025-06-15",
  },
  loyalty: {
    points: 7500,
    lifetimePoints: 12000,
    tier: "GOLD" as const,
    nextTierPoints: 42500,
  },
};

const MOCK_RECENT_ORDERS = [
  {
    id: "ord-1",
    orderNumber: "PE-20260304-100001",
    status: "DELIVERED",
    total: 545000,
    itemCount: 2,
    createdAt: "2026-03-04",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=200",
  },
  {
    id: "ord-2",
    orderNumber: "PE-20260215-099876",
    status: "SHIPPED",
    total: 185000,
    itemCount: 1,
    createdAt: "2026-02-15",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=200",
  },
];

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-blue-100 text-blue-700",
  PROCESSING: "bg-blue-100 text-blue-700",
  SHIPPED: "bg-purple-100 text-purple-700",
  OUT_FOR_DELIVERY: "bg-orange-100 text-orange-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function AccountPage() {
  const tierConfig = VIP_TIER_CONFIG[MOCK_USER.profile.vipTier];
  const nextTierKey = Object.keys(VIP_TIER_CONFIG)[
    Object.keys(VIP_TIER_CONFIG).indexOf(MOCK_USER.profile.vipTier) + 1
  ] as keyof typeof VIP_TIER_CONFIG;
  const nextTierConfig = nextTierKey ? VIP_TIER_CONFIG[nextTierKey] : null;

  const progressPercent = nextTierConfig
    ? Math.min(
        100,
        ((MOCK_USER.profile.totalSpent - tierConfig.minSpend) /
          (nextTierConfig.minSpend - tierConfig.minSpend)) *
          100
      )
    : 100;

  return (
    <div className="min-h-screen bg-[#F8F6F0]">
      <AnnouncementBar />
      <Header />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
        {/* Welcome Header */}
        <div className="bg-[#0A0A0A] text-white p-6 lg:p-8 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
            <div className="w-full h-full rounded-full border-[40px] border-[#C9A84C] -translate-y-1/2 translate-x-1/2" />
          </div>
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
                  style={{ backgroundColor: tierConfig.color, color: "#0A0A0A" }}
                >
                  {MOCK_USER.firstName[0]}
                </div>
                <div>
                  <h1 className="font-display text-xl font-bold">
                    Welcome back, {MOCK_USER.firstName}
                  </h1>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className="text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-0.5"
                      style={{ backgroundColor: tierConfig.color, color: "#0A0A0A" }}
                    >
                      {tierConfig.label} Member
                    </span>
                    {MOCK_USER.profile.vipSince && (
                      <span className="text-xs text-gray-400">
                        Since {new Date(MOCK_USER.profile.vipSince).getFullYear()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <Link
              href="/account/settings"
              className="text-xs text-gray-400 hover:text-white transition-colors tracking-wider uppercase"
            >
              Settings
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Loyalty Card */}
            <div className="bg-white p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A]">
                  Loyalty Points
                </h2>
                <Link
                  href="/account/loyalty"
                  className="text-xs text-[#C9A84C] hover:underline tracking-wider uppercase"
                >
                  View All
                </Link>
              </div>

              <div className="text-center py-4">
                <div className="font-display text-4xl font-bold text-[#C9A84C]">
                  {MOCK_USER.loyalty.points.toLocaleString()}
                </div>
                <p className="text-xs text-gray-400 mt-1 tracking-wider uppercase">
                  Available Points
                </p>
              </div>

              {/* Tier Progress */}
              {nextTierConfig && (
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span>{tierConfig.label}</span>
                    <span>{nextTierConfig.label}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${progressPercent}%`,
                        backgroundColor: tierConfig.color,
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    Spend{" "}
                    <strong className="text-[#0A0A0A]">
                      {formatCurrency(nextTierConfig.minSpend - MOCK_USER.profile.totalSpent, "NGN")}
                    </strong>{" "}
                    more to reach {nextTierConfig.label}
                  </p>
                </div>
              )}

              <Link
                href="/account/loyalty"
                className="block w-full text-center border border-[#C9A84C] text-[#C9A84C] py-2.5 mt-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-colors"
              >
                Redeem Points
              </Link>
            </div>

            {/* Quick Links */}
            <div className="bg-white p-6">
              <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A] mb-4">
                My Account
              </h2>
              <nav className="space-y-1">
                {[
                  { href: "/account/orders", label: "My Orders", icon: "📦" },
                  { href: "/account/wishlist", label: "Wishlist", icon: "♡" },
                  { href: "/account/loyalty", label: "Loyalty & Rewards", icon: "💎" },
                  { href: "/account/addresses", label: "Saved Addresses", icon: "📍" },
                  { href: "/account/settings", label: "Account Settings", icon: "⚙️" },
                  { href: "/vip/concierge", label: "Concierge Service", icon: "✦" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 py-2.5 px-3 text-sm text-gray-700 hover:bg-[#F8F6F0] hover:text-[#C9A84C] transition-colors rounded"
                  >
                    <span className="text-base">{link.icon}</span>
                    <span>{link.label}</span>
                    <span className="ml-auto text-gray-300">›</span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Total Orders", value: "12", icon: "📦" },
                { label: "Total Spent", value: formatCurrency(MOCK_USER.profile.totalSpent, "NGN"), icon: "💳" },
                { label: "Lifetime Points", value: MOCK_USER.loyalty.lifetimePoints.toLocaleString(), icon: "⭐" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white p-4 text-center">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="font-display text-lg font-bold text-[#0A0A0A]">{stat.value}</div>
                  <div className="text-[10px] text-gray-400 tracking-wider uppercase mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-white p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0A0A0A]">
                  Recent Orders
                </h2>
                <Link
                  href="/account/orders"
                  className="text-xs text-[#C9A84C] hover:underline tracking-wider uppercase"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-4">
                {MOCK_RECENT_ORDERS.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                  >
                    <div
                      className="w-14 h-14 bg-[#F8F6F0] bg-cover bg-center flex-shrink-0"
                      style={{ backgroundImage: `url('${order.image}')` }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-[#0A0A0A]">
                          {order.orderNumber}
                        </p>
                        <span
                          className={`text-[9px] font-bold tracking-wider uppercase px-2 py-1 rounded-full ${
                            STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {order.itemCount} item{order.itemCount > 1 ? "s" : ""} ·{" "}
                        {new Date(order.createdAt).toLocaleDateString("en-NG", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm font-semibold text-[#0A0A0A] mt-1">
                        {formatCurrency(order.total, "NGN")}
                      </p>
                    </div>
                    <Link
                      href={`/account/orders/${order.id}`}
                      className="text-xs text-gray-400 hover:text-[#C9A84C] transition-colors flex-shrink-0"
                    >
                      View →
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* VIP Benefits */}
            <div className="bg-[#0A0A0A] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A84C]">
                  Your {tierConfig.label} Benefits
                </h2>
                <Link
                  href="/vip/tiers"
                  className="text-xs text-gray-400 hover:text-white transition-colors tracking-wider uppercase"
                >
                  All Tiers
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {tierConfig.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-2 text-xs text-gray-300">
                    <span className="text-[#C9A84C] mt-0.5 flex-shrink-0">✦</span>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
