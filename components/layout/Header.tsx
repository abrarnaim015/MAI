"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileOpen((open) => !open);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <header className="top-0 z-30 bg-white shadow-sm">
      {/* Desktop header */}
      <div className="mx-auto hidden max-w-7xl items-center justify-between px-4 py-4 md:flex lg:px-8">
        {/* Navigation Links */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            className="text-sm font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-black transition-colors"
          >
            Homepage
          </button>
          <button
            type="button"
            className="text-sm font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-black transition-colors"
          >
            About
          </button>
          <div className="relative group">
            <button
              type="button"
              className="text-sm font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-black transition-colors flex items-center gap-1"
            >
              Product
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
          <button
            type="button"
            className="text-sm font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-black transition-colors"
          >
            Find Dealer
          </button>
          <div className="relative group">
            <button
              type="button"
              className="text-sm font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-black transition-colors flex items-center gap-1"
            >
              Media & Information
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
          <button
            type="button"
            className="text-sm font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-black transition-colors"
          >
            Warranty Claim
          </button>
        </nav>

        {/* Right Side: Language Selector & Contact Button */}
        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-700 cursor-pointer hover:text-black transition-colors">
            <Image
              src="/FlagPack.svg"
              alt="FlagPack"
              width={18}
              height={18}
              priority
              className="w-auto"
            />
            <span>EN</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>

          {/* Contact Us Button */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full hover:bg-slate-50 text-black border border- px-4 py-2 text-sm font-medium transition-colors shadow-sm"
          >
            Contact Us
            <Image
              src="/contactUsBtn.svg"
              alt="contactUsBtn"
              width={18}
              height={18}
              priority
              className="w-auto"
            />
          </a>
        </div>
      </div>

      {/* Mobile header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 md:hidden">
        <Link href="#top" className="flex items-center"></Link>

        <div className="flex items-center gap-3">
          {/* Mobile language pill (UI only) */}
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-full border border-gray-200 px-2.5 py-1 text-xs font-medium text-gray-700"
            aria-label="Language selector"
          >
            <Image
              src="/FlagPack.svg"
              alt="Language"
              width={14}
              height={14}
              priority
              className="w-auto"
            />
            <span>EN</span>
          </button>

          {/* Hamburger icon */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="inline-flex items-center justify-center rounded-full border border-gray-200 p-2 text-gray-700"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <div
        className={`md:hidden border-t border-gray-200 bg-white shadow-sm origin-top transition-all duration-200 ${
          mobileOpen
            ? "scale-y-100 opacity-100"
            : "pointer-events-none scale-y-0 opacity-0 max-h-0"
        }`}
      >
        <nav
          aria-label="Mobile primary navigation"
          className="mx-auto max-w-7xl px-4 py-4 space-y-1"
        >
          {[
            "Homepage",
            "About",
            "Product",
            "Find Dealer",
            "Media & Information",
            "Warranty Claim",
          ].map((label) => (
            <button
              key={label}
              type="button"
              onClick={closeMobileMenu}
              className="block w-full text-left rounded-md px-3 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50"
            >
              {label}
            </button>
          ))}
          <div className="mt-3 pt-3 border-t border-gray-100">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full hover:bg-slate-50 text-black border border- px-4 py-2 text-sm font-medium transition-colors shadow-sm"
            >
              Contact Us
              <Image
                src="/contactUsBtn.svg"
                alt="contactUsBtn"
                width={18}
                height={18}
                priority
                className="w-auto"
              />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
