import React from "react";
import { PolicyType } from "./PolicyModal";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface FooterProps {
  onOpenContact: () => void;
  onOpenPolicy: (type: PolicyType) => void;
}

const EXPLORE_LINKS: { href: string; label: string; icon: React.ReactNode }[] = [
  {
    href: "/#features",
    label: "Features",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    href: "/#vibe",
    label: "How It Works",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    href: "/#stories",
    label: "Stories",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    href: "/#about",
    label: "About",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

const POLICY_LINKS: { type: PolicyType; label: string; icon: React.ReactNode }[] = [
  {
    type: "privacy",
    label: "Privacy Policy",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    type: "terms",
    label: "Terms & Conditions",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    type: "child-safety",
    label: "Child Safety Policy",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    type: "refund",
    label: "Refund Policy",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    type: "payment",
    label: "Payment Policy",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    type: "community-guidence",
    label: "Community Guidance",
    icon: (
      <svg className="w-4 h-4 text-[#FF9AA8] group-hover:text-white group-hover:scale-110 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function Footer({ onOpenContact, onOpenPolicy }: FooterProps) {
  const { ref: footerRef, isVisible } = useScrollReveal<HTMLElement>(0.08);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#24050E] via-[#1A0309] to-[#110105] text-[#EAD8DE] border-t border-[#9B203B]/25"
    >
      {/* Subtle Ambient Rose Glows */}
      <div
        className="absolute -top-36 -left-36 w-[440px] h-[440px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(207, 69, 92, 0.16), transparent 70%)" }}
      />
      <div
        className="absolute -bottom-32 -right-32 w-[440px] h-[440px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(155, 34, 60, 0.18), transparent 70%)" }}
      />

      {/* Delicate Orbital Ring */}
      <svg
        className="hidden lg:block absolute right-0 top-0 h-full w-1/2 pointer-events-none opacity-20"
        viewBox="0 0 600 500"
        fill="none"
      >
        <circle cx="480" cy="120" r="220" stroke="#FF9AA8" strokeWidth="1" strokeOpacity="0.3" />
      </svg>

      {/* Oversized Subtle Editorial Watermark */}
      <div className="pointer-events-none select-none absolute -bottom-10 left-1/2 -translate-x-1/2 font-serif italic font-bold text-[120px] sm:text-[180px] lg:text-[230px] leading-none text-white/[0.025] tracking-tight whitespace-nowrap">
        QPair
      </div>

      <div
        className={`relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Main Footer Grid */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Col 1: QPair Brand */}
          <div className="md:col-span-5 space-y-5">
            <a href="/" className="inline-flex items-center gap-3 group">
              <svg
                className="w-9 h-9 transition-transform duration-300 group-hover:scale-105"
                viewBox="0 0 40 36"
                fill="none"
              >
                <path
                  d="M19.5 31C19.5 31 6 22.2 6 12.2C6 7.4 9.7 4 14.2 4C16.9 4 19.3 5.4 20.5 7.6C21.7 5.4 24.1 4 26.8 4C31.3 4 35 7.4 35 12.2C35 15.8 33.1 19.2 30.5 22.2"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M23.4 14.6C25.7 14.6 27.6 16.5 27.6 18.8C27.6 22.5 22.6 26.1 20.5 27.6C18.4 26.1 13.4 22.5 13.4 18.8C13.4 16.5 15.3 14.6 17.6 14.6C19 14.6 20 15.4 20.5 16.3C21 15.4 22 14.6 23.4 14.6Z"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.5 25.2C18.5 27.8 22.5 29.8 27.2 31.8"
                  stroke="#FF9AA8"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-bold text-white tracking-tight">
                  QPair
                </span>
                <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-[#D8B8C2] mt-1">
                  DIGITALRAIZ CREATIVE SOLUTIONS
                </span>
              </div>
            </a>

            <p className="text-sm text-[#E2CDD4] leading-relaxed max-w-sm">
              <strong className="text-white font-semibold">Digitalraiz Creative Solutions</strong>{" "}
              builds calm, studio-grade communication platforms like{" "}
              <strong className="text-[#FFB3BE] font-semibold">QPair</strong> &mdash; uniting
              1080p HD Video, Opus HD Voice, and AES-256 Encrypted Chat.
            </p>

            {/* Circular Social Buttons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.youtube.com/channel/UCtFUWP86wBENpQTkeVuCgOA"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/8 border border-white/15 hover:bg-[#9B223C] hover:border-[#9B223C] flex items-center justify-center transition-all group"
              >
                <svg
                  className="w-4 h-4 text-[#EAD8DE] group-hover:text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/solo__hearts/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/8 border border-white/15 hover:bg-[#9B223C] hover:border-[#9B223C] flex items-center justify-center transition-all group"
              >
                <svg
                  className="w-4 h-4 text-[#EAD8DE] group-hover:text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/Solohearts789"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/8 border border-white/15 hover:bg-[#9B223C] hover:border-[#9B223C] flex items-center justify-center transition-all group"
              >
                <svg
                  className="w-4 h-4 text-[#EAD8DE] group-hover:text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Explore Navigation with Icons */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[10px] font-semibold text-[#FFB3BE] uppercase tracking-[0.2em]">
              Explore
            </h4>
            <ul className="space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#DEC7CE] hover:text-white font-medium transition-colors flex items-center gap-2.5 group"
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legal & Policies with Icons */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[10px] font-semibold text-[#FFB3BE] uppercase tracking-[0.2em]">
              Legal
            </h4>
            <ul className="space-y-3">
              {POLICY_LINKS.map((item) => (
                <li key={item.type}>
                  <button
                    onClick={() => onOpenPolicy(item.type)}
                    className="text-sm text-[#DEC7CE] hover:text-white font-medium transition-colors text-left flex items-center gap-2.5 group cursor-pointer"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Studio Contact */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-semibold text-[#FFB3BE] uppercase tracking-[0.2em]">
              Studio Contact
            </h4>
            <div className="space-y-3">
              <a href="mailto:info@digitalraiz.com" className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-white/8 border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-[#9B223C] group-hover:border-[#9B223C] transition-all">
                  <svg
                    className="w-3.5 h-3.5 text-[#FF9AA8] group-hover:text-white transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="text-sm text-[#DEC7CE] group-hover:text-white font-medium transition-colors">
                  info@digitalraiz.com
                </span>
              </a>

              <a href="tel:+919494613601" className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-white/8 border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-[#9B223C] group-hover:border-[#9B223C] transition-all">
                  <svg
                    className="w-3.5 h-3.5 text-[#FF9AA8] group-hover:text-white transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="text-sm text-[#DEC7CE] group-hover:text-white font-medium transition-colors">
                  +91 94946 13601
                </span>
              </a>

              <a
                href="https://maps.app.goo.gl/L8yfZ6qfGep1ETGS6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-full bg-white/8 border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-[#9B223C] group-hover:border-[#9B223C] transition-all">
                  <svg
                    className="w-3.5 h-3.5 text-[#FF9AA8] group-hover:text-white transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <span className="text-sm text-[#DEC7CE] group-hover:text-white font-medium transition-colors">
                  Digitalraiz App Engineering Studio
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#B89AA3]">
            &copy; {new Date().getFullYear()} Digitalraiz Creative Solutions. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#DEC7CE] hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <span className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[10px]">
              &uarr;
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
