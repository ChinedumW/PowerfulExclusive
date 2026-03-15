import Link from "next/link";
import { Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";

const FOOTER_LINKS = {
  Shop: [
    { label: "New Arrivals", href: "/products?filter=new" },
    { label: "Women", href: "/collections/women" },
    { label: "Men", href: "/collections/men" },
    { label: "Accessories", href: "/collections/accessories" },
    { label: "Collections", href: "/collections" },
    { label: "Designers", href: "/designers" },
    { label: "VIP Exclusive", href: "/vip" },
  ],
  "Customer Care": [
    { label: "Contact Us", href: "/contact" },
    { label: "Size Guide", href: "/size-guide" },
    { label: "Shipping & Delivery", href: "/shipping" },
    { label: "Returns & Exchanges", href: "/returns" },
    { label: "Track Your Order", href: "/track-order" },
    { label: "FAQs", href: "/faqs" },
  ],
  "About Us": [
    { label: "Our Story", href: "/about" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Press", href: "/press" },
    { label: "Careers", href: "/careers" },
    { label: "Affiliate Program", href: "/affiliates" },
  ],
  "VIP Program": [
    { label: "Loyalty Rewards", href: "/loyalty" },
    { label: "VIP Tiers", href: "/vip/tiers" },
    { label: "Concierge Service", href: "/vip/concierge" },
    { label: "Private Events", href: "/vip/events" },
    { label: "Refer a Friend", href: "/referral" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Instagram, href: "https://instagram.com/powerfulexclusive", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com/powerfulexcl", label: "Twitter" },
  { icon: Facebook, href: "https://facebook.com/powerfulexclusive", label: "Facebook" },
  { icon: Youtube, href: "https://youtube.com/powerfulexclusive", label: "YouTube" },
];

const PAYMENT_METHODS = ["Paystack", "Flutterwave", "Stripe", "Visa", "Mastercard", "Verve"];

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="font-display text-2xl font-bold tracking-[0.1em] text-white uppercase">
                Powerful
              </div>
              <div className="font-display text-sm font-light tracking-[0.4em] text-[#C9A84C] uppercase -mt-1">
                Exclusive
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              The pinnacle of African luxury fashion. Curated collections from Nigeria&apos;s finest designers and global luxury houses.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={14} className="text-[#C9A84C] flex-shrink-0" />
                <span>hello@powerfulexclusive.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={14} className="text-[#C9A84C] flex-shrink-0" />
                <span>+234 800 POWERFUL</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin size={14} className="text-[#C9A84C] flex-shrink-0" />
                <span>Victoria Island, Lagos, Nigeria</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-[#C9A84C] hover:border-[#C9A84C] transition-colors"
                  aria-label={label}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A84C] mb-5">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
              <span>© 2026 Powerful Exclusive. All rights reserved.</span>
              <Link href="/privacy" className="hover:text-gray-300 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-gray-300 transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="hover:text-gray-300 transition-colors">
                Cookie Policy
              </Link>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 mr-1">Secure payments:</span>
              {PAYMENT_METHODS.map((method) => (
                <div
                  key={method}
                  className="bg-gray-800 text-gray-300 text-[9px] font-bold px-2 py-1 rounded tracking-wider"
                >
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
