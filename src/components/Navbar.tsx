import React, { useState, useEffect } from "react";

type NavKey = "features" | "how-it-works" | "stories" | "about" | "privacy";

const NAV_ITEMS: { key: NavKey; label: string; href: string }[] = [
  { key: "features", label: "Features", href: "/#features" },
  // { key: "how-it-works", label: "How It Works", href: "/#vibe" },
  { key: "stories", label: "Stories", href: "/#stories" },
  { key: "about", label: "About", href: "/#about" },
  { key: "privacy", label: "Privacy", href: "/privacy" },
];

export default function Navbar({ onOpenContact }: { onOpenContact: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<NavKey>("features");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled
          ? "bg-[#FAF7FF]/92 backdrop-blur-xl border-[#6D00FF]/15 py-2 shadow-sm shadow-[#16072E]/5"
          : "bg-transparent border-transparent py-2.5"
        }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-6">
        {/* Left: Official QPair Logo */}
        <a href="/" className="flex items-center group shrink-0">
          <img
            src="/QP-Logo.webp"
            alt="QPair — Quick Pair"
            className="h-7 sm:h-8 w-auto object-contain drop-shadow-[0_2px_10px_rgba(109,0,255,0.12)] transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Center: Navigation Links with Dot-and-Line Active Indicator */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = activeLink === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setActiveLink(item.key)}
                className="relative py-1.5 font-sans text-[13.5px] tracking-[0.01em] transition-colors group"
              >
                <span
                  className={
                    isActive
                      ? "text-[#16072E] font-semibold"
                      : "text-[#3A2558]/80 font-medium hover:text-[#6D00FF]"
                  }
                >
                  {item.label}
                </span>

                {/* Active Dot + Hairline Underline */}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 flex items-center justify-center transition-opacity duration-200 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-45"
                    }`}
                >
                  <span className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#FF007A]/70 to-transparent" />
                  <span className="absolute w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#FF007A] to-[#6D00FF]" />
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right: Download App + Open App Pill Button */}
        <div className="hidden md:flex items-center gap-6 shrink-0">
          <button
            onClick={onOpenContact}
            className={`font-sans text-[13px] font-semibold tracking-wide transition-colors cursor-pointer ${
              scrolled
                ? "text-[#FF007A] hover:text-[#6D00FF]"
                : "text-[#FF85C0] hover:text-white"
            }`}
          >
            Download App
          </button>

          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-3 pl-5 pr-2 py-1.5 rounded-full bg-white/95 hover:bg-white border border-[#6D00FF]/35 text-[#16072E] shadow-[0_6px_18px_-6px_rgba(109,0,255,0.2)] hover:shadow-[0_10px_24px_-6px_rgba(255,0,122,0.3)] transition-all duration-200 cursor-pointer group"
          >
            <span className="font-sans text-[13px] font-semibold tracking-wide">
              Open App
            </span>
            <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FF007A] to-[#6D00FF] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl border border-[#6D00FF]/20 text-[#16072E] hover:bg-[#6D00FF]/10 transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7FF]/98 backdrop-blur-xl border-t border-[#6D00FF]/15 px-6 py-5 space-y-3 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeLink === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                onClick={() => {
                  setActiveLink(item.key);
                  setMobileMenuOpen(false);
                }}
                className={`block py-2 font-sans text-sm border-b border-[#6D00FF]/10 ${isActive ? "text-[#6D00FF] font-semibold" : "text-[#16072E] font-medium"
                  }`}
              >
                {item.label}
              </a>
            );
          })}

          <div className="pt-3 flex items-center justify-between gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="font-sans text-sm font-semibold text-[#6D00FF] cursor-pointer"
            >
              Download App
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-white border border-[#6D00FF]/35 text-[#16072E] shadow-sm cursor-pointer"
            >
              <span className="font-sans text-sm font-semibold">Open App</span>
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FF007A] to-[#6D00FF] text-white flex items-center justify-center">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
