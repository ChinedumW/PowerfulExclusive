"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown } from "lucide-react";

const NAV_LINKS = [
  {
    label: "Women",
    href: "/collections/women",
    children: [
      { label: "New Arrivals", href: "/products?filter=new&category=women" },
      { label: "Evening Wear", href: "/collections/evening-wear" },
      { label: "Dresses", href: "/products?category=dresses" },
      { label: "Tops & Blouses", href: "/products?category=tops" },
      { label: "Trousers & Skirts", href: "/products?category=bottoms" },
      { label: "Kaftans", href: "/products?category=kaftans" },
    ],
  },
  {
    label: "Men",
    href: "/collections/men",
    children: [
      { label: "New Arrivals", href: "/products?filter=new&category=men" },
      { label: "Agbada Sets", href: "/products?category=agbada" },
      { label: "Suits & Blazers", href: "/products?category=suits" },
      { label: "Shirts", href: "/products?category=shirts" },
      { label: "Trousers", href: "/products?category=trousers" },
    ],
  },
  {
    label: "Accessories",
    href: "/collections/accessories",
    children: [
      { label: "Bags", href: "/products?category=bags" },
      { label: "Shoes", href: "/products?category=shoes" },
      { label: "Jewelry", href: "/products?category=jewelry" },
      { label: "Scarves & Wraps", href: "/products?category=scarves" },
    ],
  },
  {
    label: "Collections",
    href: "/collections",
    children: [
      { label: "AW 2026", href: "/collections/aw-2026" },
      { label: "Heritage Luxe", href: "/collections/heritage-luxe" },
      { label: "The Obsidian Edit", href: "/collections/obsidian-edit" },
    ],
  },
  {
    label: "Designers",
    href: "/designers",
    children: [
      { label: "Deola Sagoe", href: "/designers/deola-sagoe" },
      { label: "Lisa Folawiyo", href: "/designers/lisa-folawiyo" },
      { label: "Kenneth Ize", href: "/designers/kenneth-ize" },
      { label: "Maki Oh", href: "/designers/maki-oh" },
    ],
  },
  { label: "VIP", href: "/vip", children: [] },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [cartCount] = useState(2);
  const [wishlistCount] = useState(5);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 -ml-2"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} className="text-gray-900" />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="flex flex-col items-center lg:items-start"
            >
              <span className="font-display text-xl lg:text-2xl font-bold tracking-[0.1em] text-[#0A0A0A] uppercase">
                Powerful
              </span>
              <span className="font-display text-xs lg:text-sm font-light tracking-[0.4em] text-[#C9A84C] uppercase -mt-1">
                Exclusive
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 text-xs font-medium tracking-[0.12em] uppercase transition-colors hover:text-[#C9A84C] ${
                      link.label === "VIP"
                        ? "text-[#C9A84C] border border-[#C9A84C] px-3 py-1.5"
                        : "text-gray-800"
                    }`}
                  >
                    {link.label}
                    {link.children.length > 0 && (
                      <ChevronDown size={12} className="transition-transform group-hover:rotate-180" />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {link.children.length > 0 && activeDropdown === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-gray-100 shadow-lg py-2 z-50">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2.5 text-xs tracking-wider text-gray-700 hover:text-[#C9A84C] hover:bg-gray-50 transition-colors uppercase"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                href="/search"
                className="p-2 text-gray-700 hover:text-[#C9A84C] transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </Link>

              <Link
                href="/account/wishlist"
                className="p-2 text-gray-700 hover:text-[#C9A84C] transition-colors relative"
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#C9A84C] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                href="/account"
                className="p-2 text-gray-700 hover:text-[#C9A84C] transition-colors hidden sm:block"
                aria-label="Account"
              >
                <User size={20} />
              </Link>

              <Link
                href="/cart"
                className="p-2 text-gray-700 hover:text-[#C9A84C] transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#0A0A0A] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-white overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <div className="font-display text-lg font-bold tracking-widest text-[#0A0A0A] uppercase">
                  Powerful
                </div>
                <div className="font-display text-xs font-light tracking-[0.4em] text-[#C9A84C] uppercase">
                  Exclusive
                </div>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-gray-500"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="p-4">
              {NAV_LINKS.map((link) => (
                <div key={link.label} className="border-b border-gray-100 last:border-0">
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between py-4 text-sm font-medium tracking-widest uppercase ${
                      link.label === "VIP" ? "text-[#C9A84C]" : "text-gray-900"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children.length > 0 && (
                    <div className="pb-3 pl-4 space-y-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block py-1.5 text-xs text-gray-500 tracking-wider uppercase hover:text-[#C9A84C]"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="p-4 border-t space-y-3">
              <Link
                href="/account"
                className="flex items-center gap-3 py-3 text-sm text-gray-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User size={18} />
                <span className="tracking-wider uppercase text-xs">My Account</span>
              </Link>
              <Link
                href="/account/wishlist"
                className="flex items-center gap-3 py-3 text-sm text-gray-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Heart size={18} />
                <span className="tracking-wider uppercase text-xs">Wishlist ({wishlistCount})</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
