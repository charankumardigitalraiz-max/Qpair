import React, { useState, useEffect } from "react";

type NavKey = "features" | "how-it-works" | "stories" | "about" | "privacy";

const NAV_ITEMS: { key: NavKey; label: string; href: string }[] = [
  { key: "features", label: "Features", href: "/#features" },
  // { key: "how-it-works", label: "How It Works", href: "/#vibe" },
  { key: "stories", label: "Stories", href: "/#stories" },
  { key: "about", label: "About", href: "/#about" },
  { key: "privacy", label: "Privacy", href: "/privacy" },
];

function QPairLogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M19.5 31C19.5 31 6 22.2 6 12.2C6 7.4 9.7 4 14.2 4C16.9 4 19.3 5.4 20.5 7.6C21.7 5.4 24.1 4 26.8 4C31.3 4 35 7.4 35 12.2C35 15.8 33.1 19.2 30.5 22.2"
        stroke="#3B0B1A"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.4 14.6C25.7 14.6 27.6 16.5 27.6 18.8C27.6 22.5 22.6 26.1 20.5 27.6C18.4 26.1 13.4 22.5 13.4 18.8C13.4 16.5 15.3 14.6 17.6 14.6C19 14.6 20 15.4 20.5 16.3C21 15.4 22 14.6 23.4 14.6Z"
        stroke="#3B0B1A"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 25.2C18.5 27.8 22.5 29.8 27.2 31.8"
        stroke="#8A1B34"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
        ? "bg-[#F7F3EE]/92 backdrop-blur-xl border-[#9B203B]/15 py-3 shadow-sm shadow-[#3B0B1A]/5"
        : "bg-transparent border-transparent py-4"
        }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-6">
        {/* Left: QPair Brand Lockup */}
        <a href="/" className="flex items-center gap-3 group shrink-0">
          <QPairLogoMark className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-[23px] font-bold tracking-tight text-[#3B0B1A]">
              QPair
            </span>
            <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-[#7D5862] mt-1">
              DIGITALRAIZ CREATIVE SOLUTIONS
            </span>
          </div>
        </a>

        {/* Center: Editorial Navigation Links with Dot-and-Line Active Indicator */}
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
                      ? "text-[#3B0B1A] font-semibold"
                      : "text-[#4A202C]/80 font-medium hover:text-[#3B0B1A]"
                  }
                >
                  {item.label}
                </span>

                {/* Active Dot + Hairline Underline */}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 flex items-center justify-center transition-opacity duration-200 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-45"
                    }`}
                >
                  <span className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#9B203B]/70 to-transparent" />
                  <span className="absolute w-1.5 h-1.5 rounded-full bg-[#8A1B34]" />
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right: Download App + Open App Pill Button */}
        <div className="hidden md:flex items-center gap-6 shrink-0">

          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-3 pl-5 pr-2 py-1.5 rounded-full bg-[#FBF8F5] hover:bg-white border border-[#7A1830]/55 text-[#3B0B1A] shadow-[0_6px_18px_-6px_rgba(59,11,26,0.18)] hover:shadow-[0_10px_24px_-6px_rgba(122,24,48,0.28)] transition-all duration-200 cursor-pointer group"
          >
            <span className="font-sans text-[13px] font-semibold tracking-wide">
              Open App
            </span>
            <span className="w-7 h-7 rounded-full bg-gradient-to-b from-[#9B223C] to-[#741328] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl border border-[#9B203B]/20 text-[#3B0B1A] hover:bg-[#9B203B]/10 transition-colors cursor-pointer"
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
        <div className="md:hidden bg-[#F7F3EE]/98 backdrop-blur-xl border-t border-[#9B203B]/15 px-6 py-5 space-y-3 shadow-lg">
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
                className={`block py-2 font-sans text-sm border-b border-[#9B203B]/10 ${isActive ? "text-[#8A1B34] font-semibold" : "text-[#3B0B1A] font-medium"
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
              className="font-sans text-sm font-semibold text-[#8A1B34] cursor-pointer"
            >
              Download App
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-white border border-[#7A1830]/55 text-[#3B0B1A] shadow-sm cursor-pointer"
            >
              <span className="font-sans text-sm font-semibold">Open App</span>
              <span className="w-6 h-6 rounded-full bg-gradient-to-b from-[#9B223C] to-[#741328] text-white flex items-center justify-center">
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
